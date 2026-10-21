'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CreditCard, PackageSearch, Plus, Truck } from 'lucide-react';

import { useCatalogItem } from '@/components/shop/ProductCard';
import { useShop } from '@/components/shop/ShopProvider';
import { LEAD_PRODUCT_SLUG } from '@/lib/catalog-display';
import { HERO_PHOTO, getHeroSpecs } from '@/lib/hero-display';
import type { ApiProduct } from '@/lib/shop-api';
import { formatPrice } from '@/lib/shop-pricing';
import { heroBody, heroDisplay, heroLabel } from './hero/fonts';
import HeroWordmark from './hero/HeroWordmark';
import s from './hero/Hero.module.css';

const PRODUCT_HREF = '/produit/hoco-ew75';

/** Factual only: each line describes how the checkout works today. */
const REASSURANCE = [
  { Icon: CreditCard, text: 'Paiement par carte sécurisé' },
  { Icon: Truck, text: 'Livraison affichée avant de payer' },
  { Icon: PackageSearch, text: 'Suivi de commande en ligne' },
] as const;

/** Price, Duo offer and actions for the live lead product (price, stock and Duo come from the API). */
function BuyBox({ item }: { item: ApiProduct }) {
  const product = useCatalogItem(item);
  const hasDuo = product.duoSavings > 0 && item.duoPrice != null;

  return (
    <>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
        <p className="flex items-baseline gap-2">
          <strong className={`${s.price} text-[40px] font-semibold leading-none tracking-[-0.03em] text-white md:text-[52px]`}>
            {formatPrice(item.price)}
          </strong>
          <span className="text-sm text-[#98a1ad]">la paire</span>
        </p>
        <p className="flex items-center gap-2 pb-1.5 text-xs text-[#a6aebb]" aria-live="polite">
          <span
            aria-hidden
            className={`size-1.5 rounded-full ${
              product.soldOut ? 'bg-[#4a515c]' : product.inCart ? 'bg-[#ff2b2b]' : 'bg-[#3fd69a] shadow-[0_0_8px_#3fd69a99]'
            }`}
          />
          <span className={product.inCart ? 'font-semibold text-[#ff6b6b]' : undefined}>{product.status}</span>
        </p>
      </div>

      {hasDuo && (
        <a href="#offres" className={`${s.duo} mt-3.5 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-[13px] text-[#e6e9ee] min-[375px]:text-[14px]`}>
          <span>
            <span className="mr-2 inline-block rounded-full bg-[#ff2b2b] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
              Duo
            </span>
            <strong className="font-semibold text-white">2 paires pour {formatPrice(item.duoPrice!)}</strong>
            <span className="whitespace-nowrap text-[#ff8a8a]"> · −{formatPrice(product.duoSavings)}</span>
            <span className="sr-only"> d’économie</span>
          </span>
          <ArrowRight size={16} className="shrink-0 text-[#ff4d4d]" aria-hidden />
        </a>
      )}

      <div data-hero-cta className="mt-4 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={product.add}
          disabled={!product.canAdd}
          aria-label={`Ajouter ${product.name} au panier`}
          className={`${s.primary} sm:min-w-[220px]`}
        >
          <Plus size={17} aria-hidden /> {product.soldOut ? 'Épuisé' : 'Ajouter au panier'}
        </button>
        <Link href={PRODUCT_HREF} className={s.ghost}>
          Voir la fiche
        </Link>
      </div>
    </>
  );
}

function BuySkeleton() {
  return (
    <div role="status" aria-label="Chargement du prix">
      <div className={`${s.skeleton} h-12 w-44 rounded-xl`} />
      <div className={`${s.skeleton} mt-4 h-12 w-full max-w-[420px] rounded-2xl`} />
      <div data-hero-cta className={`${s.skeleton} mt-5 h-12 w-full max-w-[420px] rounded-full`} />
    </div>
  );
}

/** Without the live product (API unavailable or product missing), never show a price that is not confirmed. */
function BuyFallback() {
  return (
    <div data-hero-cta className="flex flex-col gap-3 sm:flex-row">
      <Link href={PRODUCT_HREF} className={s.primary}>
        Voir le produit <ArrowRight size={16} aria-hidden />
      </Link>
      <Link href="/boutique" className={s.ghost}>
        Voir la boutique
      </Link>
    </div>
  );
}

/** Home hero: CONNECTA brand first, the Hoco EW75 as the product on sale. */
export default function Hero() {
  const { catalog, catalogLoading } = useShop();
  const lead = catalog.find((item) => item.slug === LEAD_PRODUCT_SLUG);
  const specs = getHeroSpecs();

  return (
    <section
      aria-labelledby="hero-title"
      className={`${s.hero} ${heroDisplay.variable} ${heroBody.variable} ${heroLabel.variable}`}
    >
      <div className={s.grid} aria-hidden />
      <div className={`${s.layout} mx-auto max-w-[1240px] px-4 pb-12 pt-8 sm:px-6 md:pb-16 md:pt-12 lg:px-8 lg:pb-20 lg:pt-16`}>
        <div className={`${s.areaBrand} flex items-center gap-3`}>
          <HeroWordmark className="h-auto w-[132px] sm:w-[150px]" title="CONNECTA" />
          <span aria-hidden className="h-3 w-px bg-[#d3d8df40]" />
          <span className={s.label}>Sélection audio</span>
        </div>

        <div className={s.areaTitle}>
          <h1 id="hero-title" className="mt-3 text-[34px] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-[48px] lg:mt-7 lg:text-[60px] xl:text-[66px]">
            Écouteurs sans fil
            <br />
            <span className={s.titanium}>Hoco EW75</span>
          </h1>
        </div>

        <p className={`${s.areaSpecs} mt-4 text-[14px] leading-6 text-[#a6aebb] md:text-[17px] md:leading-7 lg:mt-4`}>
          {specs.join(' · ')} · boîtier de recharge
        </p>

        <figure className={`${s.areaPhoto} ${s.stage} relative m-0 -mt-3 mb-1 pb-2 lg:my-0 lg:self-center lg:pb-8`}>
          <Image
            src={HERO_PHOTO.src}
            alt={HERO_PHOTO.alt}
            width={HERO_PHOTO.width}
            height={HERO_PHOTO.height}
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className={`${s.photo} mx-auto h-auto w-full max-w-[225px] sm:max-w-[400px] lg:max-w-[600px]`}
          />
        </figure>

        <div className={`${s.areaBuy} lg:mt-8`}>
          {lead ? <BuyBox item={lead} /> : catalogLoading ? <BuySkeleton /> : <BuyFallback />}
        </div>

        <ul className={`${s.areaFacts} mt-7 grid gap-2.5 border-t border-[#d3d8df1a] pt-5 text-[13px] text-[#a6aebb] sm:grid-cols-3 sm:gap-4 lg:self-start`}>
          {REASSURANCE.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-2.5">
              <Icon size={16} className="shrink-0 text-[#ff4d4d]" aria-hidden />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
