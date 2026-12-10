import { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/navigation';
import { SITE } from '../../data/site';
import NavDrawer from '../ui/NavDrawer';

interface HeaderProps {
  navOpen: boolean;
  setNavOpen: (open: boolean) => void;
}

export default function Header({ navOpen, setNavOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openKey, setOpenKey] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 드로어가 열릴 때마다 openKey 증가 → 메뉴 아이템 애니메이션 재트리거
  useEffect(() => {
    if (navOpen) setOpenKey(k => k + 1);
  }, [navOpen]);

  const closeDrawer = useCallback(() => setNavOpen(false), [setNavOpen]);

  const handleNavClick = useCallback((href: string) => {
    setNavOpen(false);
    const target = document.querySelector(href);
    if (target) {
      // 드로어 닫힘 애니메이션(350ms) 완료 후 스크롤
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 350);
    }
  }, [setNavOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'bg-surface/95 backdrop-blur-sm border-b border-black/5'
            : 'bg-transparent'
        }`}
      >
        <div className="page-container">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* 텍스트 로고 */}
            <a
              href="#"
              className={`font-display font-bold text-sm tracking-[0.2em] transition-colors duration-300 ${
                scrolled ? 'text-primary hover:text-secondary' : 'text-surface hover:text-surface/70'
              }`}
              aria-label={`${SITE.name} 홈`}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              {SITE.name}
            </a>

            {/* 데스크톱 내비게이션 */}
            <nav className="hidden md:flex items-center gap-8" aria-label="주요 메뉴">
              {NAV_LINKS.map(({ href, label }) => (
                <button
                  key={href}
                  type="button"
                  onClick={() => handleNavClick(href)}
                  className={`text-xs tracking-widest font-display font-medium transition-colors duration-300 ${
                    scrolled
                      ? 'text-secondary hover:text-primary'
                      : 'text-surface/80 hover:text-surface'
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>

            {/* 모바일 햄버거 */}
            <button
              type="button"
              onClick={() => setNavOpen(!navOpen)}
              className={`md:hidden w-9 h-9 flex items-center justify-center transition-colors duration-200 ${
                scrolled ? 'text-primary hover:text-secondary' : 'text-surface hover:text-surface/70'
              }`}
              aria-label={navOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={navOpen}
            >
              <Menu size={20} />
            </button>

          </div>
        </div>
      </header>

      {/* 모바일 사이드 드로어 */}
      <NavDrawer open={navOpen} onClose={closeDrawer}>

        {/* 드로어 헤더: 로고 + 닫기 버튼 */}
        <div className="flex items-center justify-between px-5 h-16 shrink-0 border-b border-black/[0.06]">
          <span className="font-display font-bold text-sm tracking-[0.2em] text-primary">
            {SITE.name}
          </span>
          <button
            type="button"
            onClick={closeDrawer}
            className="w-9 h-9 flex items-center justify-center text-secondary hover:text-primary transition-colors duration-200"
            aria-label="메뉴 닫기"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* 내비게이션 — key로 열릴 때마다 아이템 재마운트 → 애니메이션 재실행 */}
        <nav
          key={openKey}
          className="flex-1 flex flex-col justify-start pt-4 px-6"
          aria-label="모바일 메뉴"
        >
          {NAV_LINKS.map(({ href, label, en }, i) => (
            <button
              key={href}
              type="button"
              onClick={() => handleNavClick(href)}
              className="drawer-item-in group flex items-baseline gap-3 py-5 border-b border-black/[0.07] text-left w-full first:border-t first:border-black/[0.07] hover:bg-primary/[0.03] transition-colors duration-200"
              style={{ animationDelay: `${i * 55 + 60}ms` }}
            >
              {/* 번호 */}
              <span className="font-display text-xs text-accent w-5 shrink-0 tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* 한글 메뉴명 */}
              <span className="font-display font-medium text-[1.15rem] text-primary group-hover:text-accent transition-colors duration-200 leading-none flex-1">
                {label}
              </span>

              {/* 영문 메뉴명 */}
              <span className="font-display text-[11px] text-secondary tracking-[0.08em] shrink-0">
                {en}
              </span>
            </button>
          ))}
        </nav>

        {/* 드로어 하단: 브랜드 + 소개 문구 */}
        <div className="px-6 pt-5 pb-10 shrink-0 border-t border-black/[0.06]">
          <p className="text-[11px] text-secondary/50 tracking-[0.2em] font-display">
            {SITE.name}
          </p>
          <p className="mt-2 text-xs text-secondary/70 leading-relaxed break-keep">
            {SITE.tagline}
          </p>
        </div>

      </NavDrawer>
    </>
  );
}
