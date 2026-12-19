/** Small print marks shared across the site, drawn like the hero poster's. */

export const STAR_D = 'M100 0 Q105 55 200 60 Q105 65 100 120 Q95 65 0 60 Q95 55 100 0 Z';

export function Star({ className = '', title }) {
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden={!title} role={title ? 'img' : undefined} fill="currentColor">
      {title && <title>{title}</title>}
      <path d={STAR_D} />
    </svg>
  );
}

export function Spark({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden fill="currentColor">
      <path d="M10 0 Q11 9 20 10 Q11 11 10 20 Q9 11 0 10 Q9 9 10 0 Z" />
    </svg>
  );
}

export function Arrow({ dir = 'se', className = '' }) {
  const rot = { nw: 0, ne: 90, se: 180, sw: 270 }[dir];
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M3 3 L13 13 M3 3 H10 M3 3 V10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

/** The masthead's contour lines, static, as a background layer. */
export function Contours({ lines = 18, className = '' }) {
  const W = 1200;
  const H = lines * 14;
  const path = (i) => {
    let d = '';
    for (let k = 0; k <= 80; k++) {
      const x = (k / 80) * W;
      const y = (i + 0.5) * 14 + 2.4 * Math.sin(x * 0.011 + i * 0.37) + 1.6 * Math.sin(x * 0.027 - i * 0.21);
      d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    return d;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      <g fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.8" vectorEffect="non-scaling-stroke">
        {Array.from({ length: lines }, (_, i) => <path key={i} d={path(i)} vectorEffect="non-scaling-stroke" />)}
      </g>
    </svg>
  );
}

/**
 * A word set like the poster title: first and last letters in the swash
 * script, the rest in wide display caps.
 */
export function SwashWord({ word, className = '' }) {
  const chars = Array.from(word);
  const n = chars.length;
  return (
    <span className={`inline-flex items-baseline whitespace-nowrap leading-none ${className}`}>
      <span className="sr-only">{word}</span>
      {chars.map((c, i) => {
        const swash = i === 0 || (i === n - 1 && n > 1);
        return (
          <span
            key={i}
            aria-hidden
            className={swash ? 'relative z-[1] font-script normal-case' : 'font-display font-medium uppercase'}
            style={
              swash
                ? { fontSize: '1.32em', lineHeight: 0.8, margin: i === 0 ? '0 -0.05em 0 0' : '0 0 0 -0.06em', textTransform: i === 0 ? 'uppercase' : 'lowercase' }
                : { display: 'inline-block', transform: 'scaleX(1.12)', margin: '0 0.045em', letterSpacing: '0.015em' }
            }
          >
            {c === ' ' ? ' ' : c}
          </span>
        );
      })}
    </span>
  );
}

/** Section label: (01) — Services */
export function Eyebrow({ no, children, className = '' }) {
  return (
    <p className={`label flex items-center gap-3 ${className}`}>
      {no && <span className="text-red">({no})</span>}
      <span className="square-mark" />
      <span>{children}</span>
    </p>
  );
}
