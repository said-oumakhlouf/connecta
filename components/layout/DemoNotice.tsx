import { SOURCE_URL } from '@/lib/api-config';

type DemoNoticeProps = Readonly<{
  /** What the visitor cannot do here, e.g. "La commande n’est pas activée". */
  children: string;
}>;

/** Replaces the features that need the backend when the site is published without it. */
export default function DemoNotice({ children }: DemoNoticeProps) {
  return (
    <div
      role="status"
      className="mt-6 rounded-2xl bg-[#f7f8fa] p-5 text-sm leading-6 text-[#4a4f58]"
    >
      <strong className="block font-semibold text-[#17191d]">
        Site de démonstration
      </strong>
      <p className="mt-1">{children}</p>
      <a
        href={SOURCE_URL}
        className="mt-3 inline-block font-semibold text-[#235bfa] underline underline-offset-4"
      >
        Voir le parcours complet et le code sur GitHub
      </a>
    </div>
  );
}
