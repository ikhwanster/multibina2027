import { Building2, ClipboardList, LayoutGrid, Phone, Wrench } from 'lucide-react';
import type { Lang } from '../types/catalog';

interface MobileBottomNavProps {
  lang: Lang;
  quoteCount: number;
  onOpenQuote: () => void;
}

export function MobileBottomNav({ lang, quoteCount, onOpenQuote }: MobileBottomNavProps) {
  const links = [
    { href: '#katalog', icon: LayoutGrid, label: lang === 'id' ? 'Katalog' : 'Catalog' },
    { href: '#layanan', icon: Wrench, label: lang === 'id' ? 'Layanan' : 'Services' },
    { href: '#profil', icon: Building2, label: lang === 'id' ? 'Profil' : 'Company' },
    { href: '#kontak', icon: Phone, label: lang === 'id' ? 'Kontak' : 'Contact' },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe lg:hidden"
    >
      <div className="mx-auto grid h-14 max-w-2xl grid-cols-5 items-center">
        {links.map(({ href, icon: Icon, label }) => (
          <a
            key={href}
            href={href}
            className="flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-slate-600 transition-colors active:bg-slate-100 hover:text-[#1D4ED8]"
          >
            <Icon className="h-[19px] w-[19px]" strokeWidth={1.8} aria-hidden="true" />
            <span className="text-[10px] font-medium leading-none whitespace-nowrap">{label}</span>
          </a>
        ))}

        <button
          type="button"
          onClick={onOpenQuote}
          className="relative flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-[#1D4ED8] transition-colors active:bg-blue-50 cursor-pointer"
        >
          <ClipboardList className="h-[19px] w-[19px]" strokeWidth={2} aria-hidden="true" />
          <span className="text-[10px] font-semibold leading-none whitespace-nowrap tabular-nums">
            {quoteCount > 0
              ? `${lang === 'id' ? 'RFQ' : 'Quote'} (${quoteCount})`
              : lang === 'id'
                ? 'Penawaran'
                : 'Quote'}
          </span>
        </button>
      </div>
    </nav>
  );
}
