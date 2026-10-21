import { useId } from 'react';

import s from './LogoEye.module.css';

/**
 * Red light of the CONNECTA wordmark: replaces the inner stroke of the final A (`M671 39v9`)
 * in the 704×72 logo geometry. Same drawing and animation as the CONNECTA V2 logo;
 * only this stroke glows, the rest of the wordmark stays still.
 */
export default function LogoEye() {
  const id = useId().replace(/:/g, '');
  const glow = `logo-eye-glow-${id}`;
  const halo = `logo-eye-halo-${id}`;

  return (
    <g>
      <defs>
        <radialGradient id={halo}>
          <stop offset="0" stopColor="#ff2b2b" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#ff2b2b" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ff2b2b" stopOpacity="0" />
        </radialGradient>
        <filter id={glow} x="-300%" y="-300%" width="700%" height="700%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="671" cy="43.5" r="22" fill={`url(#${halo})`} className={s.eyeHalo} />
      <path d="M671 39v9" stroke="#ff2b2b" strokeWidth="4.5" filter={`url(#${glow})`} className={s.eye} />
      <circle cx="671" cy="43.5" r="1.6" fill="#fff4f4" className={s.eye} />
    </g>
  );
}
