import { BookOpen, ClipboardList, LayoutGrid, Phone, Wrench } from 'lucide-react';
import type { Lang } from '../types/catalog';

interface MobileBottomNavProps {
  lang: Lang;
  quoteCount: number;
  activePage: 'home' | 'articles';
  onNavigate: (page: 'home' | 'articles', sectionId?: string) => void;
  onOpenQuote: () => void;
}

export function MobileBottomNav({
  lang,
  quoteCount,
  activePage,
  onNavigate,
  onOpenQuote,
}: MobileBottomNavProps) {
  const links: {
    id: string;
    icon: typeof LayoutGrid;
    label: string;
    page: 'home' | 'articles';
    sectionId?: string;
  }[] = [
    { id: 'katalog', icon: LayoutGrid, label: lang === 'id' ? 'Katalog' : 'Catalog', page: 'home', sectionId: 'katalog' },
    { id: 'artikel', icon: BookOpen, label: lang === 'id' ? 'Artikel' : 'Articles', page: 'articles' },
    { id: 'layanan', icon: Wrench, label: lang === 'id' ? 'Layanan' : 'Services', page: 'home', sectionId: 'layanan' },
    { id: 'kontak', icon: Phone, label: lang === 'id' ? 'Kontak' : 'Contact', page: 'home', sectionId: 'kontak' },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe lg:hidden"
    >
      <div className="mx-auto grid h-14 max-w-2xl grid-cols-5 items-center">
        {links.map(({ id, icon: Icon, label, page, sectionId }) => {
          const isActive = page === 'articles' && activePage === 'articles';
          return (
            <a
              key={id}
              href={page === 'articles' ? '#artikel' : `#${sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(page, sectionId);
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors active:bg-slate-100 hover:text-[#1D4ED8] ${
                isActive ? 'text-[#1D4ED8]' : 'text-slate-600'
              }`}
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.2 : 1.8} aria-hidden="true" />
              <span className={`text-[10px] leading-none whitespace-nowrap ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {label}
              </span>
            </a>
          );
        })}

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
