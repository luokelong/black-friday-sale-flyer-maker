import React from 'react';
import type {
  FlyerLayoutMode,
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Clean black & white high-contrast layout built for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#94A3B8]'],
  },
  {
    id: 'electric-midnight',
    name: 'Electric Midnight',
    description: 'Matte black poster with layered electric cyan & cobalt corner slashes',
    isPro: true,
    swatchClasses: ['bg-[#0D0F12]', 'bg-[#00B4F0]', 'bg-[#1877D2]'],
  },
  {
    id: 'luxury-noir-gold',
    name: 'Luxury Noir Gold',
    description: 'Obsidian canvas with champagne gold accents & editorial serif type',
    isPro: true,
    swatchClasses: ['bg-[#111113]', 'bg-[#E2BE66]', 'bg-[#6E511B]'],
  },
  {
    id: 'crimson-flash',
    name: 'Crimson Flash',
    description: 'Deep carbon backdrop with high-urgency retail crimson diagonals',
    isPro: true,
    swatchClasses: ['bg-[#120D0F]', 'bg-[#F42C4F]', 'bg-[#7A0D25]'],
  },
];

interface FlyerPalette {
  tileBg: string;
  tileBorder: string | null;
  innerFrame: string | null;
  ribbonColors: [string, string, string, string];
  ribbonStroke: string | null;
  dotGridFill: string;
  dotColumnFills: [string, string, string, string, string];
  kickerFill: string;
  headlineTopFill: string;
  headlineBottomFill: string;
  discountFill: string;
  ctaFill: string;
  ctaTextFill: string;
  promoBoxFill: string;
  promoBoxStroke: string;
  promoLabelFill: string;
  promoCodeFill: string;
  datesFill: string;
  websiteFill: string;
  storeFill: string;
  displayFont: string;
  sansFont: string;
  monoFont: string;
  cutGuideStroke: string;
}

const FLYER_PALETTES: Record<ThemeId, FlyerPalette> = {
  'ink-saver': {
    tileBg: '#FFFFFF',
    tileBorder: '#111111',
    innerFrame: null,
    ribbonColors: ['#111111', '#94A3B8', '#CBD5E1', '#E2E8F0'],
    ribbonStroke: null,
    dotGridFill: '#64748B',
    dotColumnFills: ['#111111', '#334155', '#64748B', '#94A3B8', '#CBD5E1'],
    kickerFill: '#334155',
    headlineTopFill: '#111111',
    headlineBottomFill: '#475569',
    discountFill: '#111111',
    ctaFill: '#111111',
    ctaTextFill: '#FFFFFF',
    promoBoxFill: '#F8FAFC',
    promoBoxStroke: '#111111',
    promoLabelFill: '#475569',
    promoCodeFill: '#111111',
    datesFill: '#334155',
    websiteFill: '#111111',
    storeFill: '#475569',
    displayFont: '"Helvetica", Arial, sans-serif',
    sansFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
    cutGuideStroke: '#94A3B8',
  },
  'electric-midnight': {
    tileBg: '#0D0F12',
    tileBorder: null,
    innerFrame: null,
    ribbonColors: ['#00B4F0', '#1877D2', '#0B357A', '#082252'],
    ribbonStroke: null,
    dotGridFill: '#E2E8F0',
    dotColumnFills: ['#00B4F0', '#0291C7', '#086C96', '#0D4B69', '#123042'],
    kickerFill: '#E2E8F0',
    headlineTopFill: '#FFFFFF',
    headlineBottomFill: '#00B4F0',
    discountFill: '#FFFFFF',
    ctaFill: '#00B4F0',
    ctaTextFill: '#0D0F12',
    promoBoxFill: '#131A24',
    promoBoxStroke: '#00B4F0',
    promoLabelFill: '#94A3B8',
    promoCodeFill: '#00B4F0',
    datesFill: '#CBD5E1',
    websiteFill: '#F1F5F9',
    storeFill: '#94A3B8',
    displayFont: '"Helvetica", Arial, sans-serif',
    sansFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
    cutGuideStroke: '#64748B',
  },
  'luxury-noir-gold': {
    tileBg: '#111113',
    tileBorder: null,
    innerFrame: null,
    ribbonColors: ['#E2BE66', '#B98D32', '#6E511B', '#3B2B0E'],
    ribbonStroke: null,
    dotGridFill: '#E6D5A9',
    dotColumnFills: ['#E2BE66', '#C29B44', '#94742E', '#664F1E', '#3D2F12'],
    kickerFill: '#D8C79E',
    headlineTopFill: '#FAF6EE',
    headlineBottomFill: '#E2BE66',
    discountFill: '#FAF6EE',
    ctaFill: '#E2BE66',
    ctaTextFill: '#111113',
    promoBoxFill: '#1A1711',
    promoBoxStroke: '#B98D32',
    promoLabelFill: '#BFB08D',
    promoCodeFill: '#E2BE66',
    datesFill: '#D8C79E',
    websiteFill: '#FAF6EE',
    storeFill: '#A89C82',
    displayFont: '"Times", Georgia, serif',
    sansFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
    cutGuideStroke: '#8A7340',
  },
  'crimson-flash': {
    tileBg: '#120D0F',
    tileBorder: null,
    innerFrame: null,
    ribbonColors: ['#F42C4F', '#C41438', '#7A0D25', '#440715'],
    ribbonStroke: null,
    dotGridFill: '#F3E8EB',
    dotColumnFills: ['#F42C4F', '#C91D3D', '#99142E', '#690D20', '#3E0813'],
    kickerFill: '#F1D4DA',
    headlineTopFill: '#FFFFFF',
    headlineBottomFill: '#F42C4F',
    discountFill: '#FFFFFF',
    ctaFill: '#F42C4F',
    ctaTextFill: '#FFFFFF',
    promoBoxFill: '#1F1015',
    promoBoxStroke: '#F42C4F',
    promoLabelFill: '#D6B3BC',
    promoCodeFill: '#FDA4AF',
    datesFill: '#E2C8CE',
    websiteFill: '#F8F0F2',
    storeFill: '#B5949B',
    displayFont: '"Helvetica", Arial, sans-serif',
    sansFont: '"Helvetica", Arial, sans-serif',
    monoFont: '"Courier", monospace',
    cutGuideStroke: '#944A59',
  },
};

export interface FlyerCopyData {
  kicker: string;
  headlineTop: string;
  headlineBottom: string;
  discountText: string;
  ctaLabel: string;
  saleDates: string;
  promoCode: string;
  websiteText: string;
  storeDetails: string;
}

export interface BlackFridayFlyerCanvasProps {
  copy: FlyerCopyData;
  paper: PaperConfig;
  layoutMode: FlyerLayoutMode;
  showCutGuides: boolean;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

interface Point {
  x: number;
  y: number;
}

interface RectBounds {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Analytic Sutherland-Hodgman polygon clipper against an axis-aligned rectangle.
 * Produces exact flat <polygon> coordinates so corner diagonal bars never need
 * SVG <clipPath> or CSS clip-path (100% compatible with svg2pdf.js).
 */
function clipPolygonToRect(points: Point[], rect: RectBounds): Point[] {
  const minX = rect.x;
  const maxX = rect.x + rect.w;
  const minY = rect.y;
  const maxY = rect.y + rect.h;

  const clipAgainstEdge = (
    input: Point[],
    isInside: (p: Point) => boolean,
    intersect: (a: Point, b: Point) => Point
  ): Point[] => {
    if (input.length === 0) {
      return [];
    }
    const output: Point[] = [];
    let prev = input[input.length - 1];
    let prevInside = isInside(prev);

    for (const curr of input) {
      const currInside = isInside(curr);
      if (currInside) {
        if (!prevInside) {
          output.push(intersect(prev, curr));
        }
        output.push(curr);
      } else if (prevInside) {
        output.push(intersect(prev, curr));
      }
      prev = curr;
      prevInside = currInside;
    }
    return output;
  };

  let poly = points;
  poly = clipAgainstEdge(
    poly,
    (p) => p.x >= minX,
    (a, b) => {
      const t = (minX - a.x) / (b.x - a.x);
      return { x: minX, y: a.y + t * (b.y - a.y) };
    }
  );
  poly = clipAgainstEdge(
    poly,
    (p) => p.x <= maxX,
    (a, b) => {
      const t = (maxX - a.x) / (b.x - a.x);
      return { x: maxX, y: a.y + t * (b.y - a.y) };
    }
  );
  poly = clipAgainstEdge(
    poly,
    (p) => p.y >= minY,
    (a, b) => {
      const t = (minY - a.y) / (b.y - a.y);
      return { x: a.x + t * (b.x - a.x), y: minY };
    }
  );
  poly = clipAgainstEdge(
    poly,
    (p) => p.y <= maxY,
    (a, b) => {
      const t = (maxY - a.y) / (b.y - a.y);
      return { x: a.x + t * (b.x - a.x), y: maxY };
    }
  );

  return poly;
}

function buildRotatedRect(
  cx: number,
  cy: number,
  length: number,
  thickness: number,
  angleDeg: number
): Point[] {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const hl = length / 2;
  const ht = thickness / 2;

  const corners: [number, number][] = [
    [-hl, -ht],
    [hl, -ht],
    [hl, ht],
    [-hl, ht],
  ];

  return corners.map(([lx, ly]) => ({
    x: cx + lx * cos - ly * sin,
    y: cy + lx * sin + ly * cos,
  }));
}

function formatPoints(pts: Point[]): string {
  return pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
}

function fitFontSize(
  text: string,
  maxWidth: number,
  preferredSize: number,
  minSize: number,
  charWidthRatio: number,
  letterSpacing = 0
): number {
  const len = Math.max(1, text.length);
  const effectiveChars = len * charWidthRatio;
  const availableForChars = Math.max(12, maxWidth - Math.max(0, len - 1) * letterSpacing);
  const computed = availableForChars / effectiveChars;
  return Math.max(minSize, Math.min(preferredSize, computed));
}

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

interface RibbonSpec {
  // Normalized relative to a corner scale unit U = Math.min(w, h)
  cx: number;
  cy: number;
  len: number;
  thick: number;
  colorIdx: 0 | 1 | 2 | 3;
}

// Layered 45-degree corner bars faithfully inspired by the attached Black Friday poster
const CORNER_RIBBONS: RibbonSpec[] = [
  // Deepest dark base diagonal
  { cx: 0.12, cy: 0.17, len: 0.68, thick: 0.082, colorIdx: 3 },
  // Medium cobalt/secondary wide diagonal extending down-left to top-right
  { cx: 0.24, cy: 0.15, len: 0.72, thick: 0.064, colorIdx: 2 },
  // Prominent mid-layer accent slash
  { cx: 0.19, cy: 0.09, len: 0.56, thick: 0.056, colorIdx: 1 },
  // Bright focal foreground slash near top-left
  { cx: 0.16, cy: 0.08, len: 0.42, thick: 0.05, colorIdx: 0 },
  // Outer corner bright accent strip
  { cx: 0.04, cy: 0.03, len: 0.34, thick: 0.042, colorIdx: 0 },
  // Lower parallel thin cobalt accent line
  { cx: 0.11, cy: 0.245, len: 0.46, thick: 0.022, colorIdx: 1 },
];

interface FlyerTileProps {
  bounds: RectBounds;
  copy: FlyerCopyData;
  palette: FlyerPalette;
  isLandscape: boolean;
  isFullBleed: boolean;
  tileKey: string;
}

function FlyerTile({
  bounds,
  copy,
  palette,
  isLandscape,
  isFullBleed,
  tileKey,
}: FlyerTileProps) {
  const { x, y, w, h } = bounds;
  const cx = x + w / 2;
  const minDim = Math.min(w, h);
  const cornerUnit = isLandscape ? minDim * 0.78 : minDim * 0.96;

  // Compute clipped top-left & mirrored bottom-right corner diagonal polygons
  const topLeftPolygons = CORNER_RIBBONS.map((spec, idx) => {
    const raw = buildRotatedRect(
      x + spec.cx * cornerUnit,
      y + spec.cy * cornerUnit,
      spec.len * cornerUnit,
      spec.thick * cornerUnit,
      -45
    );
    const clipped = clipPolygonToRect(raw, bounds);
    return {
      key: `${tileKey}-tl-${idx}`,
      points: clipped,
      fill: palette.ribbonColors[spec.colorIdx],
    };
  }).filter((p) => p.points.length >= 3);

  const bottomRightPolygons = CORNER_RIBBONS.map((spec, idx) => {
    const raw = buildRotatedRect(
      x + w - spec.cx * cornerUnit,
      y + h - spec.cy * cornerUnit,
      spec.len * cornerUnit,
      spec.thick * cornerUnit,
      -45
    );
    const clipped = clipPolygonToRect(raw, bounds);
    return {
      key: `${tileKey}-br-${idx}`,
      points: clipped,
      fill: palette.ribbonColors[spec.colorIdx],
    };
  }).filter((p) => p.points.length >= 3);

  // Dot matrix coordinates (4x4 micro-dots in top-right and bottom-left)
  const dotSpacing = minDim * (isLandscape ? 0.026 : 0.024);
  const dotRadius = Math.max(0.8, minDim * 0.0036);
  const topDotGridOriginX = isLandscape ? x + w * 0.77 : x + w * 0.65;
  const topDotGridOriginY = isLandscape ? y + h * 0.12 : y + h * 0.115;
  const bottomDotGridOriginX = isLandscape ? x + w * 0.14 : x + w * 0.23;
  const bottomDotGridOriginY = isLandscape
    ? y + h * 0.88 - dotSpacing * 3
    : y + h * 0.885 - dotSpacing * 3;

  // Vertical 5-dot stepped accent columns (top-right edge & bottom-left edge)
  const colDotR = Math.max(2.2, minDim * (isLandscape ? 0.0155 : 0.0145));
  const colDotStep = colDotR * 3.25;
  const colInsetX = Math.max(
    isFullBleed ? 22 : 12,
    w * (isLandscape ? 0.065 : 0.078)
  );
  const rightColX = x + w - colInsetX;
  const rightColStartY = y + h * (isLandscape ? 0.14 : 0.095);
  const leftColX = x + colInsetX;
  const leftColEndY = y + h * (isLandscape ? 0.86 : 0.905);

  // Clean sanitized display strings
  const kicker = clampText(copy.kicker, 36).toUpperCase();
  const headlineTop = clampText(copy.headlineTop || 'BLACK', 18).toUpperCase();
  const headlineBottom = clampText(copy.headlineBottom, 18).toUpperCase();
  const discountText = clampText(copy.discountText, 28).toUpperCase();
  const ctaLabel = clampText(copy.ctaLabel, 22).toUpperCase();
  const promoCode = clampText(copy.promoCode, 20).toUpperCase();
  const saleDates = clampText(copy.saleDates, 48).toUpperCase();
  const websiteText = clampText(copy.websiteText, 56);
  const storeDetails = clampText(copy.storeDetails, 64);

  // Safe inner text width (leaves generous print-safe margin from edges, corner slashes & dot columns)
  const textSafeW = w * (isLandscape ? 0.62 : isFullBleed ? 0.74 : 0.78);
  const isSerifDisplay = palette.displayFont.includes('Times');
  const displayCharRatio = isSerifDisplay ? 0.68 : 0.64;

  // Adaptive vertical rhythm scale factor driven by tile height
  const s = (isFullBleed ? h * 0.92 : h) / 720;

  // Compute font sizes dynamically so custom copy never overflows
  const kickerSize = kicker
    ? fitFontSize(kicker, textSafeW * 0.9, 18 * s, 6.8, 0.66, 3.2 * s)
    : 0;
  const kickerTracking = kickerSize * 0.22;

  const preferredHeadlineSize = (isLandscape ? 114 : 110) * s;
  const headlineTopSize = fitFontSize(
    headlineTop,
    textSafeW,
    preferredHeadlineSize,
    18 * s,
    displayCharRatio,
    1.5 * s
  );
  const headlineBottomSize = headlineBottom
    ? fitFontSize(
        headlineBottom,
        textSafeW,
        preferredHeadlineSize,
        18 * s,
        displayCharRatio,
        1.5 * s
      )
    : 0;
  // Unify both headline lines smoothly when lengths are close, or cap disparity for strong lockup balance
  const unifiedHeadlineSize = headlineBottom
    ? Math.min(headlineTopSize, headlineBottomSize)
    : headlineTopSize;

  const discountSize = discountText
    ? fitFontSize(discountText, textSafeW * 0.95, 31 * s, 9, 0.66, 2.2 * s)
    : 0;
  const discountTracking = discountSize * 0.1;

  const ctaFontSize = ctaLabel
    ? fitFontSize(ctaLabel, textSafeW * 0.62, 18.5 * s, 7.5, 0.64, 1.4 * s)
    : 0;
  const ctaPaddingX = Math.max(12, 34 * s);
  const ctaHeight = ctaLabel ? Math.max(18, ctaFontSize * 2.15) : 0;
  const ctaWidth = ctaLabel
    ? Math.min(
        textSafeW * 0.82,
        Math.max(
          ctaFontSize * 6.5,
          ctaLabel.length * ctaFontSize * 0.68 + ctaPaddingX * 2
        )
      )
    : 0;

  const promoFullText = promoCode ? `USE CODE  ${promoCode}` : '';
  const promoFontSize = promoCode
    ? fitFontSize(promoFullText, textSafeW * 0.72, 13 * s, 6.4, 0.63, 1.2 * s)
    : 0;
  const promoBoxHeight = promoCode ? Math.max(15, promoFontSize * 2.05) : 0;
  const promoBoxWidth = promoCode
    ? Math.min(
        textSafeW * 0.82,
        Math.max(promoFontSize * 11, promoFullText.length * promoFontSize * 0.7 + 28 * s)
      )
    : 0;

  const datesSize = saleDates
    ? fitFontSize(saleDates, textSafeW * 0.94, 12.5 * s, 6.2, 0.64, 1.6 * s)
    : 0;
  const websiteSize = websiteText
    ? fitFontSize(websiteText, textSafeW * 0.94, 14.5 * s, 6.5, 0.56, 1.0 * s)
    : 0;
  const storeSize = storeDetails
    ? fitFontSize(storeDetails, textSafeW * 0.94, 11.5 * s, 6, 0.55, 0.4 * s)
    : 0;

  // Measure active vertical blocks so optional fields collapse cleanly and content stays optically centered
  interface VerticalBlock {
    id: string;
    height: number;
    gapAfter: number;
  }

  const blocks: VerticalBlock[] = [];
  if (kicker) {
    blocks.push({ id: 'kicker', height: kickerSize * 1.15, gapAfter: 16 * s });
  }
  blocks.push({
    id: 'headlineTop',
    height: unifiedHeadlineSize * 0.88,
    gapAfter: headlineBottom ? 12 * s : 22 * s,
  });
  if (headlineBottom) {
    blocks.push({
      id: 'headlineBottom',
      height: unifiedHeadlineSize * 0.88,
      gapAfter: 24 * s,
    });
  }
  if (discountText) {
    blocks.push({
      id: 'discount',
      height: discountSize * 1.05,
      gapAfter: 20 * s,
    });
  }
  if (ctaLabel) {
    blocks.push({
      id: 'cta',
      height: ctaHeight,
      gapAfter: promoCode ? 14 * s : 20 * s,
    });
  }
  if (promoCode) {
    blocks.push({
      id: 'promo',
      height: promoBoxHeight,
      gapAfter: 16 * s,
    });
  }
  if (saleDates) {
    blocks.push({
      id: 'dates',
      height: datesSize * 1.2,
      gapAfter: websiteText || storeDetails ? 10 * s : 0,
    });
  }
  if (websiteText) {
    blocks.push({
      id: 'website',
      height: websiteSize * 1.2,
      gapAfter: storeDetails ? 8 * s : 0,
    });
  }
  if (storeDetails) {
    blocks.push({
      id: 'store',
      height: storeSize * 1.2,
      gapAfter: 0,
    });
  }

  // Zero out trailing gap on final block
  if (blocks.length > 0) {
    blocks[blocks.length - 1].gapAfter = 0;
  }

  const totalBlockHeight = blocks.reduce((acc, b) => acc + b.height + b.gapAfter, 0);
  const maxAllowedHeight = h * (isLandscape ? 0.8 : isFullBleed ? 0.74 : 0.78);
  const verticalCompression =
    totalBlockHeight > maxAllowedHeight ? maxAllowedHeight / totalBlockHeight : 1;

  const compressedHeight = totalBlockHeight * verticalCompression;
  let cursorY = y + (h - compressedHeight) / 2;

  const blockPositions: Record<string, { top: number; height: number; midY: number }> = {};
  for (const b of blocks) {
    const bh = b.height * verticalCompression;
    blockPositions[b.id] = {
      top: cursorY,
      height: bh,
      midY: cursorY + bh / 2,
    };
    cursorY += bh + b.gapAfter * verticalCompression;
  }

  return (
    <g key={tileKey}>
      {/* Tile background */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={palette.tileBg}
        stroke={palette.tileBorder ?? 'none'}
        strokeWidth={palette.tileBorder ? 1.25 : 0}
      />

      {/* Top-Left Clipped Diagonal Slashes */}
      {topLeftPolygons.map((poly) => (
        <polygon
          key={poly.key}
          points={formatPoints(poly.points)}
          fill={poly.fill}
          stroke={palette.ribbonStroke ?? 'none'}
          strokeWidth={palette.ribbonStroke ? 0.5 : 0}
        />
      ))}

      {/* Bottom-Right Clipped Diagonal Slashes */}
      {bottomRightPolygons.map((poly) => (
        <polygon
          key={poly.key}
          points={formatPoints(poly.points)}
          fill={poly.fill}
          stroke={palette.ribbonStroke ?? 'none'}
          strokeWidth={palette.ribbonStroke ? 0.5 : 0}
        />
      ))}

      {/* Top-Right 4x4 Micro Dot Matrix */}
      <g>
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <circle
              key={`${tileKey}-td-${row}-${col}`}
              cx={topDotGridOriginX + col * dotSpacing}
              cy={topDotGridOriginY + row * dotSpacing}
              r={dotRadius}
              fill={palette.dotGridFill}
            />
          ))
        )}
      </g>

      {/* Bottom-Left 4x4 Micro Dot Matrix */}
      <g>
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <circle
              key={`${tileKey}-bd-${row}-${col}`}
              cx={bottomDotGridOriginX + col * dotSpacing}
              cy={bottomDotGridOriginY + row * dotSpacing}
              r={dotRadius}
              fill={palette.dotGridFill}
            />
          ))
        )}
      </g>

      {/* Top-Right Stepped 5-Dot Vertical Column */}
      <g>
        {palette.dotColumnFills.map((fillColor, idx) => (
          <circle
            key={`${tileKey}-rc-${idx}`}
            cx={rightColX}
            cy={rightColStartY + idx * colDotStep}
            r={colDotR}
            fill={fillColor}
          />
        ))}
      </g>

      {/* Bottom-Left Stepped 5-Dot Vertical Column (reversed fade) */}
      <g>
        {[...palette.dotColumnFills].reverse().map((fillColor, idx) => (
          <circle
            key={`${tileKey}-lc-${idx}`}
            cx={leftColX}
            cy={leftColEndY - (4 - idx) * colDotStep}
            r={colDotR}
            fill={fillColor}
          />
        ))}
      </g>

      {/* Kicker */}
      {kicker && blockPositions.kicker ? (
        <text
          x={cx}
          y={blockPositions.kicker.midY}
          fill={palette.kickerFill}
          fontFamily={palette.sansFont}
          fontSize={kickerSize * verticalCompression}
          fontWeight={400}
          letterSpacing={kickerTracking * verticalCompression}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {kicker}
        </text>
      ) : null}

      {/* Stacked Display Headline Line 1 */}
      {blockPositions.headlineTop ? (
        <text
          x={cx}
          y={blockPositions.headlineTop.midY}
          fill={palette.headlineTopFill}
          fontFamily={palette.displayFont}
          fontSize={unifiedHeadlineSize * verticalCompression}
          fontWeight={700}
          letterSpacing={1.2 * s * verticalCompression}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {headlineTop}
        </text>
      ) : null}

      {/* Stacked Display Headline Line 2 */}
      {headlineBottom && blockPositions.headlineBottom ? (
        <text
          x={cx}
          y={blockPositions.headlineBottom.midY}
          fill={palette.headlineBottomFill}
          fontFamily={palette.displayFont}
          fontSize={unifiedHeadlineSize * verticalCompression}
          fontWeight={700}
          letterSpacing={1.2 * s * verticalCompression}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {headlineBottom}
        </text>
      ) : null}

      {/* Discount Offer Callout */}
      {discountText && blockPositions.discount ? (
        <text
          x={cx}
          y={blockPositions.discount.midY}
          fill={palette.discountFill}
          fontFamily={palette.sansFont}
          fontSize={discountSize * verticalCompression}
          fontWeight={700}
          letterSpacing={discountTracking * verticalCompression}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {discountText}
        </text>
      ) : null}

      {/* Rounded CTA Pill Badge */}
      {ctaLabel && blockPositions.cta ? (
        <g>
          <rect
            x={cx - ctaWidth / 2}
            y={blockPositions.cta.top}
            width={ctaWidth}
            height={blockPositions.cta.height}
            rx={Math.min(10 * s, blockPositions.cta.height * 0.28)}
            ry={Math.min(10 * s, blockPositions.cta.height * 0.28)}
            fill={palette.ctaFill}
          />
          <text
            x={cx}
            y={blockPositions.cta.midY + 0.5}
            fill={palette.ctaTextFill}
            fontFamily={palette.sansFont}
            fontSize={ctaFontSize * verticalCompression}
            fontWeight={700}
            letterSpacing={1.4 * s * verticalCompression}
            textAnchor="middle"
            dominantBaseline="central"
          >
            {ctaLabel}
          </text>
        </g>
      ) : null}

      {/* Optional Promo Code Ticket Box */}
      {promoCode && blockPositions.promo ? (
        <g>
          <rect
            x={cx - promoBoxWidth / 2}
            y={blockPositions.promo.top}
            width={promoBoxWidth}
            height={blockPositions.promo.height}
            rx={Math.max(3, 5 * s)}
            ry={Math.max(3, 5 * s)}
            fill={palette.promoBoxFill}
            stroke={palette.promoBoxStroke}
            strokeWidth={Math.max(0.75, 1.1 * s)}
            strokeDasharray={`${Math.max(2.5, 4 * s)} ${Math.max(2, 3 * s)}`}
          />
          <text
            x={cx}
            y={blockPositions.promo.midY + 0.4}
            fill={palette.promoCodeFill}
            fontFamily={palette.monoFont}
            fontSize={promoFontSize * verticalCompression}
            fontWeight={700}
            letterSpacing={1.1 * s * verticalCompression}
            textAnchor="middle"
            dominantBaseline="central"
          >
            {promoFullText}
          </text>
        </g>
      ) : null}

      {/* Optional Sale Dates */}
      {saleDates && blockPositions.dates ? (
        <text
          x={cx}
          y={blockPositions.dates.midY}
          fill={palette.datesFill}
          fontFamily={palette.sansFont}
          fontSize={datesSize * verticalCompression}
          fontWeight={700}
          letterSpacing={1.4 * s * verticalCompression}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {saleDates}
        </text>
      ) : null}

      {/* Optional Website / Contact Line */}
      {websiteText && blockPositions.website ? (
        <text
          x={cx}
          y={blockPositions.website.midY}
          fill={palette.websiteFill}
          fontFamily={palette.sansFont}
          fontSize={websiteSize * verticalCompression}
          fontWeight={400}
          letterSpacing={0.9 * s * verticalCompression}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {websiteText}
        </text>
      ) : null}

      {/* Optional Store Address / Hours */}
      {storeDetails && blockPositions.store ? (
        <text
          x={cx}
          y={blockPositions.store.midY}
          fill={palette.storeFill}
          fontFamily={palette.sansFont}
          fontSize={storeSize * verticalCompression}
          fontWeight={400}
          letterSpacing={0.3 * s * verticalCompression}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {storeDetails}
        </text>
      ) : null}

      {/* Ink Saver crisp outer border over diagonal polygons so edges remain razor sharp */}
      {palette.tileBorder ? (
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          fill="none"
          stroke={palette.tileBorder}
          strokeWidth={1.25}
        />
      ) : null}
    </g>
  );
}

export function BlackFridayFlyerCanvas({
  copy,
  paper,
  layoutMode,
  showCutGuides,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: BlackFridayFlyerCanvasProps) {
  const palette = FLYER_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const isFullBleed = activeTheme.isPro;
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Pro themes fill the entire sheet edge-to-edge (full-bleed); Ink Saver stays framed in the 36pt safe margin
  const tiles: { bounds: RectBounds; isLandscape: boolean; key: string }[] = [];

  if (layoutMode === 'poster') {
    tiles.push({
      bounds: isFullBleed
        ? { x: 0, y: 0, w: widthPt, h: heightPt }
        : { x: innerX, y: innerY, w: innerW, h: innerH },
      isLandscape: false,
      key: 'poster-0',
    });
  } else if (layoutMode === 'half-sheet') {
    if (isFullBleed) {
      const tileH = heightPt / 2;
      tiles.push(
        {
          bounds: { x: 0, y: 0, w: widthPt, h: tileH },
          isLandscape: true,
          key: 'half-0',
        },
        {
          bounds: { x: 0, y: tileH, w: widthPt, h: tileH },
          isLandscape: true,
          key: 'half-1',
        }
      );
    } else {
      const gutter = 16;
      const tileH = (innerH - gutter) / 2;
      tiles.push(
        {
          bounds: { x: innerX, y: innerY, w: innerW, h: tileH },
          isLandscape: true,
          key: 'half-0',
        },
        {
          bounds: { x: innerX, y: innerY + tileH + gutter, w: innerW, h: tileH },
          isLandscape: true,
          key: 'half-1',
        }
      );
    }
  } else if (isFullBleed) {
    const tileW = widthPt / 2;
    const tileH = heightPt / 2;
    for (let row = 0; row < 2; row += 1) {
      for (let col = 0; col < 2; col += 1) {
        tiles.push({
          bounds: {
            x: col * tileW,
            y: row * tileH,
            w: tileW,
            h: tileH,
          },
          isLandscape: false,
          key: `quarter-${row}-${col}`,
        });
      }
    }
  } else {
    const gutter = 14;
    const tileW = (innerW - gutter) / 2;
    const tileH = (innerH - gutter) / 2;
    for (let row = 0; row < 2; row += 1) {
      for (let col = 0; col < 2; col += 1) {
        tiles.push({
          bounds: {
            x: innerX + col * (tileW + gutter),
            y: innerY + row * (tileH + gutter),
            w: tileW,
            h: tileH,
          },
          isLandscape: false,
          key: `quarter-${row}-${col}`,
        });
      }
    }
  }

  const cutMidY = isFullBleed ? heightPt / 2 : innerY + innerH / 2;
  const cutMidX = isFullBleed ? widthPt / 2 : innerX + innerW / 2;
  const cutX1 = isFullBleed ? 0 : innerX - 10;
  const cutX2 = isFullBleed ? widthPt : innerX + innerW + 10;
  const cutY1 = isFullBleed ? 0 : innerY - 10;
  const cutY2 = isFullBleed ? heightPt : innerY + innerH + 10;
  const displayAriaTitle = `${copy.headlineTop || 'Black'} ${copy.headlineBottom || 'Friday'} Sale Flyer`;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayAriaTitle} - ${paper.shortLabel}`}
      >
        {/* Full-bleed paper background (dark canvas for Pro themes, white for Ink Saver) */}
        <rect
          x={0}
          y={0}
          width={widthPt}
          height={heightPt}
          fill={isFullBleed ? palette.tileBg : '#FFFFFF'}
        />

        {/* Flyer tile(s) */}
        {tiles.map((tile) => (
          <FlyerTile
            key={tile.key}
            tileKey={tile.key}
            bounds={tile.bounds}
            copy={copy}
            palette={palette}
            isLandscape={tile.isLandscape}
            isFullBleed={isFullBleed}
          />
        ))}

        {/* Optional Dashed Cut Guides for 2-Up and 4-Up Multi-Up Layouts */}
        {showCutGuides && layoutMode === 'half-sheet' ? (
          <g>
            <line
              x1={cutX1}
              y1={cutMidY}
              x2={cutX2}
              y2={cutMidY}
              stroke={palette.cutGuideStroke}
              strokeWidth={isFullBleed ? 0.85 : 0.75}
              strokeDasharray={isFullBleed ? '5 5' : '4 4'}
            />
          </g>
        ) : null}

        {showCutGuides && layoutMode === 'quarter-cards' ? (
          <g>
            <line
              x1={cutX1}
              y1={cutMidY}
              x2={cutX2}
              y2={cutMidY}
              stroke={palette.cutGuideStroke}
              strokeWidth={isFullBleed ? 0.85 : 0.75}
              strokeDasharray={isFullBleed ? '5 5' : '4 4'}
            />
            <line
              x1={cutMidX}
              y1={cutY1}
              x2={cutMidX}
              y2={cutY2}
              stroke={palette.cutGuideStroke}
              strokeWidth={isFullBleed ? 0.85 : 0.75}
              strokeDasharray={isFullBleed ? '5 5' : '4 4'}
            />
          </g>
        ) : null}

        {/* Conditional Centered Free-Tier Watermark (Ink Saver Free Theme Only) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={heightPt - 14}
            fill="#94A3B8"
            fontFamily='"Helvetica", Arial, sans-serif'
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
