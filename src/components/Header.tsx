import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Lang } from '../types/catalog';

interface HeaderProps {
  lang: Lang;
  quoteCount: number;
  activePage: 'home' | 'articles';
  onNavigate: (page: 'home' | 'articles', sectionId?: string) => void;
  onOpenQuote: () => void;
}

export function Header({
  lang,
  quoteCount,
  activePage,
  onNavigate,
  onOpenQuote,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    page: 'home' | 'articles';
    sectionId?: string;
  }[] = [
    { id: 'katalog', label: lang === 'id' ? 'Katalog' : 'Catalog', page: 'home', sectionId: 'katalog' },
    { id: 'artikel', label: lang === 'id' ? 'Artikel' : 'Articles', page: 'articles' },
    { id: 'layanan', label: lang === 'id' ? 'Layanan' : 'Services', page: 'home', sectionId: 'layanan' },
    { id: 'profil', label: lang === 'id' ? 'Profil' : 'Company', page: 'home', sectionId: 'profil' },
    { id: 'kontak', label: lang === 'id' ? 'Kontak' : 'Contact', page: 'home', sectionId: 'kontak' },
  ];

  const ctaLabel =
    lang === 'id'
      ? quoteCount > 0
        ? `Penawaran (${quoteCount})`
        : 'Daftar Penawaran'
      : quoteCount > 0
        ? `Quote List (${quoteCount})`
        : 'Quote List';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-500 bg-[#475569]/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-16 lg:gap-8 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0"
          aria-label="PT. Multibina Teknika Utama"
        >
          <img
            src="/assets/aistudio/Logo_f4aceb0c.png"
            alt="PT. Multibina Teknika Utama"
            className="h-8 w-auto object-contain lg:h-9"
          />
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-100"
        >
          {navItems.map((item) => {
            const isActive = item.page === 'articles' && activePage === 'articles';
            return (
              <a
                key={item.id}
                href={item.page === 'articles' ? '#artikel' : `#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.page, item.sectionId);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-8 decoration-slate-300 ${
                  isActive ? 'text-white underline underline-offset-8 decoration-white' : 'text-slate-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            {ctaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-400 text-white hover:bg-slate-500 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-500 bg-[#475569] px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = item.page === 'articles' && activePage === 'articles';
              return (
                <a
                  key={item.id}
                  href={item.page === 'articles' ? '#artikel' : `#${item.sectionId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate(item.page, item.sectionId);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium hover:bg-slate-500/60 hover:text-white ${
                    isActive ? 'bg-slate-600/80 text-white' : 'text-slate-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-[#1D4ED8] px-4 text-sm font-medium text-white hover:bg-[#1E40AF] tabular-nums cursor-pointer"
            >
              {ctaLabel}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
