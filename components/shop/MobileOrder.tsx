'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { heroBody, heroDisplay } from '@/components/home/hero/fonts';
import { useShop } from '@/components/shop/ShopProvider';
import { getOrderCta, getStockState, isProductPagePath } from '@/lib/product-page';
import { formatPrice } from '@/lib/shop-pricing';

/** Pages where a sticky lead-product purchase bar would compete with the page's own purpose. */
const HIDDEN_ON = new Set(['/boutique', '/compte']);

export default function MobileOrder() {
  const pathname = (usePathname() ?? '').replace(/\/+$/, '') || '/';
  if (HIDDEN_ON.has(pathname)) return null;
  return <ProductMobileOrder showName={!isProductPagePath(pathname)} pathname={pathname} />;
}

/** True while the home hero's own purchase buttons are on screen, so the bar does not duplicate them. */
function useHeroCtaVisible(pathname: string, catalogSize: number) {
  const [visible, setVisible] = useState(pathname === '/');

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      // The hero's primary button (first element of its action row) counts as visible once mostly on screen.
      const cta = document.querySelector('[data-hero-cta]');
      const primary = cta?.firstElementChild ?? cta;
      if (!primary) return setVisible(false);
      const rect = primary.getBoundingClientRect();
      setVisible(rect.bottom > 0 && rect.top < window.innerHeight - rect.height * 0.6);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
    // The hero swaps its skeleton for the real buttons once the catalogue arrives.
  }, [pathname, catalogSize]);

  return visible;
}

/** Same guards as the product page button (loading, API errors, availability, offer quantity).
 * Prices appear only once they come from the API. */
function ProductMobileOrder({ showName, pathname }: { showName: boolean; pathname: string }) {
  const { offer, order, product, productLoading, productError, isSubmitting, catalog } = useShop();
  const hidden = useHeroCtaVisible(pathname, catalog.length);
  const stock = getStockState({ loading: productLoading, error: productError, product });
  const cta = getOrderCta({
    stock,
    quantity: offer.quantity,
    isSubmitting,
    productLoaded: product !== null,
  });

  return (
    <div
      inert={hidden}
      aria-hidden={hidden || undefined}
      className={`${heroDisplay.variable} ${heroBody.variable} fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-[#d3d8df1f] bg-[linear-gradient(180deg,#0b1733f2,#04060af7)] px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] text-[#e6e9ee] shadow-[0_-12px_32px_#00000066] backdrop-blur-xl transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none sm:px-5.5 md:hidden ${
        hidden ? 'pointer-events-none translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="min-w-0">
        <div className="flex items-baseline gap-1.5">
          {cta.priceValidated ? (
            <>
              <strong className="text-[19px] font-semibold tracking-[-0.6px] text-white [font-family:var(--font-hero-display),sans-serif]">
                {formatPrice(Math.round(offer.price * 100))}
              </strong>
              <span className="text-[11px] text-[#98a1ad]">
                {offer.quantity > 1 ? 'le pack' : 'la paire'}
              </span>
            </>
          ) : (
            <span aria-hidden className="my-1 block h-5 w-20 animate-pulse rounded-md bg-[#d3d8df1f]" />
          )}
        </div>

        <span
          role="status"
          className={`block max-w-48 truncate text-[11px] ${cta.status === 'insufficient' || cta.status === 'unavailable' ? 'text-[#ff8a8a]' : 'text-[#a6aebb]'}`}
        >
          {cta.hint ?? (showName ? `Hoco EW75 · ${offer.title}` : offer.title)}
        </span>
      </div>

      <button
        type="button"
        onClick={() => order()}
        disabled={cta.disabled}
        className="shrink-0 rounded-full bg-[linear-gradient(180deg,#ff3b3b,#c8101b)] px-5 py-3 text-[12px] font-bold text-white shadow-[inset_0_0_0_1px_#ff5a5a66,0_10px_24px_-10px_#ff2b2bcc] transition active:scale-[0.98] [font-family:var(--font-hero-body),sans-serif] disabled:cursor-not-allowed disabled:bg-none disabled:bg-[#2a2f39] disabled:text-[#7c8492] disabled:shadow-none disabled:active:scale-100"
      >
        {cta.status === 'checking' ? 'Vérification…' : cta.status === 'ready' || cta.status === 'submitting' ? 'Ajouter au panier' : 'Indisponible'}
      </button>
    </div>
  );
}
