import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { NAV_LINKS } from '../../data/navigation';
import { SITE } from '../../data/site';
import { SITE_LINKS, DEMO_MODE, type LinkId } from '../../data/links';
import { LEGAL_DOCS, type LegalKey } from '../../data/legal';
import { useDemoModal } from '../../hooks/useDemoModal';
import DemoModal from '../ui/DemoModal';
import Modal from '../ui/Modal';

const InstagramIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

const SNS_ICONS: Record<string, React.ReactElement> = {
  kakao:     <MessageCircle size={14} strokeWidth={1.75} aria-hidden="true" />,
  instagram: <InstagramIcon size={14} />,
};

const addressOneLiner = SITE.business.address.replace(/\n/g, ' ');

const SNS_LINKS = Object.values(SITE_LINKS).filter(
  link => link.showInSNS && (DEMO_MODE || link.href),
);

const enabledDocs = Object.entries(LEGAL_DOCS).filter(([, doc]) => doc.enabled);

export default function Footer() {
  const { activeLink, handleLinkClick, closeModal } = useDemoModal();
  const [activeLegal, setActiveLegal] = useState<LegalKey | null>(null);

  return (
    <footer className="bg-background">
      <div className="page-container py-10 md:py-14">
        <div className="flex flex-col items-center text-center">

          {/* 로고 */}
          <a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display font-bold text-sm tracking-[0.2em] text-primary hover:text-secondary transition-colors"
            aria-label={`${SITE.name} 홈`}
          >
            {SITE.name}
          </a>

          {/* 슬로건 */}
          <p className="mt-2 text-xs text-secondary font-display tracking-widest">
            {SITE.slogan}
          </p>

          {/* 메뉴 */}
          <nav
            className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2"
            aria-label="푸터 주요 메뉴"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-xs text-primary/70 hover:text-primary transition-colors tracking-wide"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* SNS */}
          {SNS_LINKS.length > 0 && (
            <div className="mt-5 flex gap-2.5">
              {SNS_LINKS.map(link => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id as LinkId)}
                  className="w-8 h-8 rounded-2xl border border-black/20 flex items-center justify-center text-secondary hover:text-primary hover:border-black/35 transition-colors"
                  aria-label={link.modalTitle}
                >
                  {SNS_ICONS[link.id]}
                </button>
              ))}
            </div>
          )}

          {/* 구분선 */}
          <div className="mt-7 w-full border-t border-black/12" />

          {/* 정책 링크 — legal.ts의 enabled 항목만 표시 */}
          {enabledDocs.length > 0 && (
            <div className="mt-5 flex items-center justify-center gap-5 text-xs text-secondary/70">
              {enabledDocs.map(([key, doc]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveLegal(key as LegalKey)}
                  className="underline underline-offset-2 decoration-current hover:text-primary transition-colors"
                >
                  {doc.title}
                </button>
              ))}
            </div>
          )}

          {/* 저작권 */}
          <p className="mt-2 text-xs text-secondary/70">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>

          {/* 사업자 정보 — 파인프린트 */}
          <address className="mt-5 not-italic max-w-2xl w-full">
            <p className="text-xs text-secondary/70 leading-relaxed break-keep">
              상호: {SITE.business.name}&ensp;·&ensp;대표자: {SITE.business.ceo}&ensp;·&ensp;사업자등록번호: {SITE.business.registration}
            </p>
            <p className="mt-1 text-xs text-secondary/70 leading-relaxed break-keep">
              {addressOneLiner}&ensp;·&ensp;
              <a href={`tel:${SITE.business.tel}`} className="hover:text-primary transition-colors">{SITE.business.tel}</a>&ensp;·&ensp;
              <a href={`mailto:${SITE.business.email}`} className="hover:text-primary transition-colors">{SITE.business.email}</a>
            </p>
          </address>

          {/* HY STUDIO 크레딧 */}
          <p className="mt-4 text-xs text-secondary/55">
            Designed & Built by HY STUDIO
          </p>

        </div>
      </div>

      {/* 연락처 DemoModal */}
      {activeLink && <DemoModal link={activeLink} onClose={closeModal} />}

      {/* 법적 고지 Modal */}
      {activeLegal && (
        <Modal
          title={LEGAL_DOCS[activeLegal].title}
          onClose={() => setActiveLegal(null)}
        >
          <p className="text-sm text-secondary leading-relaxed whitespace-pre-line">
            {LEGAL_DOCS[activeLegal].body}
          </p>
        </Modal>
      )}
    </footer>
  );
}
