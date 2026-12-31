import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  BlackFridayFlyerCanvas,
  THEME_OPTIONS,
} from './components/BlackFridayFlyerCanvas';
import type {
  FlyerLayoutMode,
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface FlyerFormState extends Record<string, unknown> {
  kicker: string;
  headlineTop: string;
  headlineBottom: string;
  discountText: string;
  ctaLabel: string;
  promoCode: string;
  saleDates: string;
  websiteText: string;
  storeDetails: string;
  layoutMode: FlyerLayoutMode;
  showCutGuides: boolean;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'black-friday-sale-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const DEFAULT_FORM_STATE: FlyerFormState = {
  kicker: 'SPECIAL OFFER',
  headlineTop: 'BLACK',
  headlineBottom: 'FRIDAY',
  discountText: 'UP TO 50% OFF',
  ctaLabel: 'SHOP NOW',
  promoCode: 'BF50',
  saleDates: 'NOV 27 – NOV 30 · IN-STORE & ONLINE',
  websiteText: 'www.yourstore.com',
  storeDetails: '124 Main Street · Open 9 AM – 9 PM',
  layoutMode: 'poster',
  showCutGuides: true,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const LAYOUT_OPTIONS: {
  id: FlyerLayoutMode;
  label: string;
  detail: string;
}[] = [
  { id: 'poster', label: '1-Up Poster', detail: 'Full page' },
  { id: 'half-sheet', label: '2-Up Half', detail: '2 flyers' },
  { id: 'quarter-cards', label: '4-Up Cards', detail: '4 handouts' },
];

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_LAYOUT_MODES = new Set<FlyerLayoutMode>([
  'poster',
  'half-sheet',
  'quarter-cards',
]);

function sanitizeString(
  value: unknown,
  fallback: string,
  maxLength: number
): string {
  return typeof value === 'string' ? value.slice(0, maxLength) : fallback;
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const layoutMode: FlyerLayoutMode =
    typeof raw.layoutMode === 'string' &&
    VALID_LAYOUT_MODES.has(raw.layoutMode as FlyerLayoutMode)
      ? (raw.layoutMode as FlyerLayoutMode)
      : defaults.layoutMode;

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    kicker: sanitizeString(raw.kicker, defaults.kicker, 36),
    headlineTop: sanitizeString(raw.headlineTop, defaults.headlineTop, 18),
    headlineBottom: sanitizeString(raw.headlineBottom, defaults.headlineBottom, 18),
    discountText: sanitizeString(raw.discountText, defaults.discountText, 28),
    ctaLabel: sanitizeString(raw.ctaLabel, defaults.ctaLabel, 22),
    promoCode: sanitizeString(raw.promoCode, defaults.promoCode, 20),
    saleDates: sanitizeString(raw.saleDates, defaults.saleDates, 48),
    websiteText: sanitizeString(raw.websiteText, defaults.websiteText, 56),
    storeDetails: sanitizeString(raw.storeDetails, defaults.storeDetails, 64),
    layoutMode,
    showCutGuides:
      typeof raw.showCutGuides === 'boolean'
        ? raw.showCutGuides
        : defaults.showCutGuides,
    paperSize,
    themeId,
  };
}

function toSafeFilename(headlineTop: string, headlineBottom: string): string {
  const combined = `${headlineTop} ${headlineBottom}`.trim();
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return `${slug ? `${slug}-sale-flyer` : TOOL_SLUG}.pdf`;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    kicker,
    headlineTop,
    headlineBottom,
    discountText,
    ctaLabel,
    promoCode,
    saleDates,
    websiteText,
    storeDetails,
    layoutMode,
    showCutGuides,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail:
        'Restored default Black Friday copy, 1-Up poster layout, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const flyerCopy = useMemo(
    () => ({
      kicker,
      headlineTop,
      headlineBottom,
      discountText,
      ctaLabel,
      promoCode,
      saleDates,
      websiteText,
      storeDetails,
    }),
    [
      kicker,
      headlineTop,
      headlineBottom,
      discountText,
      ctaLabel,
      promoCode,
      saleDates,
      websiteText,
      storeDetails,
    ]
  );

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(headlineTop, headlineBottom);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Flyer Copy */}
      <section aria-labelledby="section-copy" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-copy" className="text-xs font-semibold text-slate-900">
            1. Flyer Copy
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Eyebrow Kicker */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-kicker" className="text-xs font-medium text-slate-700">
              Eyebrow Tagline
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {kicker.length}/36
            </span>
          </div>
          <input
            id="flyer-kicker"
            type="text"
            value={kicker}
            maxLength={36}
            onChange={(e) => updateFormField('kicker', e.target.value)}
            placeholder="SPECIAL OFFER"
            className={INPUT_CLASS}
          />
        </div>

        {/* Two-line Display Headline */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-top" className="text-xs font-medium text-slate-700">
                Headline Line 1
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineTop.length}/18
              </span>
            </div>
            <input
              id="headline-top"
              type="text"
              value={headlineTop}
              maxLength={18}
              onChange={(e) => updateFormField('headlineTop', e.target.value)}
              placeholder="BLACK"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label
                htmlFor="headline-bottom"
                className="text-xs font-medium text-slate-700"
              >
                Headline Line 2
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineBottom.length}/18
              </span>
            </div>
            <input
              id="headline-bottom"
              type="text"
              value={headlineBottom}
              maxLength={18}
              onChange={(e) => updateFormField('headlineBottom', e.target.value)}
              placeholder="FRIDAY"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        {/* Discount Offer */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="discount-text" className="text-xs font-medium text-slate-700">
              Discount Offer
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {discountText.length}/28
            </span>
          </div>
          <input
            id="discount-text"
            type="text"
            value={discountText}
            maxLength={28}
            onChange={(e) => updateFormField('discountText', e.target.value)}
            placeholder="UP TO 50% OFF"
            className={INPUT_CLASS}
          />
        </div>

        {/* CTA Button & Promo Code */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="cta-label" className="text-xs font-medium text-slate-700">
                CTA Badge
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {ctaLabel.length}/22
              </span>
            </div>
            <input
              id="cta-label"
              type="text"
              value={ctaLabel}
              maxLength={22}
              onChange={(e) => updateFormField('ctaLabel', e.target.value)}
              placeholder="SHOP NOW"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="promo-code" className="text-xs font-medium text-slate-700">
                Promo Code
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {promoCode.length}/20
              </span>
            </div>
            <input
              id="promo-code"
              type="text"
              value={promoCode}
              maxLength={20}
              onChange={(e) => updateFormField('promoCode', e.target.value)}
              placeholder="Optional (e.g. BF50)"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        {/* Sale Dates */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sale-dates" className="text-xs font-medium text-slate-700">
              Sale Dates <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {saleDates.length}/48
            </span>
          </div>
          <input
            id="sale-dates"
            type="text"
            value={saleDates}
            maxLength={48}
            onChange={(e) => updateFormField('saleDates', e.target.value)}
            placeholder="NOV 27 – NOV 30 · IN-STORE & ONLINE"
            className={INPUT_CLASS}
          />
        </div>

        {/* Website / Contact */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="website-text" className="text-xs font-medium text-slate-700">
              Website or Social <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {websiteText.length}/56
            </span>
          </div>
          <input
            id="website-text"
            type="text"
            value={websiteText}
            maxLength={56}
            onChange={(e) => updateFormField('websiteText', e.target.value)}
            placeholder="www.yourstore.com"
            className={INPUT_CLASS}
          />
        </div>

        {/* Store Address / Hours */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="store-details" className="text-xs font-medium text-slate-700">
              Store Location &amp; Hours{' '}
              <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {storeDetails.length}/64
            </span>
          </div>
          <input
            id="store-details"
            type="text"
            value={storeDetails}
            maxLength={64}
            onChange={(e) => updateFormField('storeDetails', e.target.value)}
            placeholder="124 Main Street · Open 9 AM – 9 PM"
            className={INPUT_CLASS}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Sheet Layout */}
      <section aria-labelledby="section-layout" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            2. Sheet Layout
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            {layoutMode === 'poster'
              ? '1 flyer / sheet'
              : layoutMode === 'half-sheet'
                ? '2 flyers / sheet'
                : '4 flyers / sheet'}
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="Flyer sheet layout"
          className="grid grid-cols-3 gap-2"
        >
          {LAYOUT_OPTIONS.map((opt) => {
            const isSelected = layoutMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('layoutMode', opt.id)}
                className={`px-2.5 py-2.5 rounded-xl border-2 text-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <span className="block text-xs font-semibold text-slate-900 whitespace-nowrap">
                  {opt.label}
                </span>
                <span className="block mt-0.5 text-[11px] text-slate-500 whitespace-nowrap">
                  {opt.detail}
                </span>
              </button>
            );
          })}
        </div>

        {layoutMode !== 'poster' ? (
          <label className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-slate-50/80 border border-slate-200 cursor-pointer select-none">
            <span className="min-w-0">
              <span className="block text-xs font-medium text-slate-800">
                Show dashed cut guides
              </span>
              <span className="block text-[11px] text-slate-500">
                Adds crisp trim lines between multi-up flyers
              </span>
            </span>
            <input
              type="checkbox"
              checked={showCutGuides}
              onChange={(e) => updateFormField('showCutGuides', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer shrink-0"
            />
          </label>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/15 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 32–80 lb (120–216 gsm) matte or gloss flyer stock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so 36 pt safe margins and
          multi-up cut guides align accurately on US Letter or A4 sheets.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Match Stock to Theme
          </strong>
          Use Ink Saver on standard office paper for quick flyers, or print dark Pro themes on
          matte presentation paper or light cardstock to prevent ink curl.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Clean Multi-Up Trimming
          </strong>
          For 2-Up half-sheets and 4-Up handouts, follow the dashed trim guides with a paper
          cutter for uniform counter displays and bag stuffers.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Black Friday Sale Flyer Maker"
      toolSubtitle="Customize headlines, discounts, promo codes, layouts & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <BlackFridayFlyerCanvas
          copy={flyerCopy}
          paper={paper}
          layoutMode={layoutMode}
          showCutGuides={showCutGuides}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
