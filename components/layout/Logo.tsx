import Image from 'next/image';
import LogoEye from '@/components/layout/LogoEye';
import { SITE } from '@/data/site';

type LogoProps = {
  href?: string;
  /** Lights the A of the wordmark in red (CONNECTA identity). Used by the main navigation. */
  glow?: boolean;
};

const sizes = 'h-auto w-[158px] sm:w-[180px] md:w-[205px]';

export default function Logo({ href = '/', glow = false }: LogoProps) {
  return (
    <a
      href={href}
      aria-label={`${SITE.name}, accueil`}
      className="inline-flex shrink-0 items-center text-[#17191d] transition-opacity hover:opacity-70"
    >
      {glow ? (
        // Same drawing as /connecta-logo.svg, inline so the A can glow.
        <svg viewBox="0 0 704 72" fill="none" overflow="visible" aria-hidden className={sizes}>
          <g stroke="#17191d" strokeWidth="4" strokeLinecap="butt" strokeLinejoin="miter">
            <path d="M56 13a30 30 0 1 0 0 46" />
            <circle cx="128" cy="36" r="30" />
            <path d="M200 66V6l54 60V6M300 66V6l54 60V6M410 6h30M400 6v60h40M400 36h36M524 13a30 30 0 1 0 0 46M562 6h60M592 6v60M644 66l27-60 27 60" />
          </g>
          <LogoEye />
        </svg>
      ) : (
        <Image
          src="/connecta-logo.svg"
          alt=""
          aria-hidden="true"
          width={704}
          height={72}
          className={sizes}
          priority
        />
      )}
    </a>
  );
}
