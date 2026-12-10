import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Phone, MessageCircle, Mail, ShieldCheck, FileText } from 'lucide-react';

const InstagramIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);
import type { LinkConfig } from '../../data/links';

interface Props {
  link: LinkConfig;
  onClose: () => void;
}

const ICONS: Record<string, React.ReactElement> = {
  tel:       <Phone         size={22} strokeWidth={1.75} aria-hidden="true" />,
  kakao:     <MessageCircle size={22} strokeWidth={1.75} aria-hidden="true" />,
  instagram: <InstagramIcon size={22} />,
  email:     <Mail          size={22} strokeWidth={1.75} aria-hidden="true" />,
  privacy:   <ShieldCheck   size={22} strokeWidth={1.75} aria-hidden="true" />,
  terms:     <FileText      size={22} strokeWidth={1.75} aria-hidden="true" />,
};

export default function DemoModal({ link, onClose }: Props) {
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    confirmRef.current?.focus();
    return () => { prev?.focus(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="modal-enter relative bg-surface max-w-[360px] w-full p-8 text-center">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center text-secondary hover:text-primary transition-colors duration-200"
          aria-label="닫기"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="w-11 h-11 mx-auto rounded-2xl bg-background flex items-center justify-center text-primary mb-5">
          {ICONS[link.id]}
        </div>

        <h2
          id="demo-modal-title"
          className="font-display font-semibold text-base text-primary"
        >
          {link.modalTitle}
        </h2>

        <p className="mt-2 text-sm text-secondary leading-relaxed whitespace-pre-line">
          {link.modalDesc}
        </p>

        <p className="mt-3 text-xs text-accent">
          * 현재 연락처 등록 전 시안입니다. 운영 시 실제 연결됩니다.
        </p>

        <button
          ref={confirmRef}
          onClick={onClose}
          className="mt-6 w-full bg-primary text-surface py-3 font-display font-medium text-sm tracking-wide hover:bg-secondary hover:text-surface/85 transition-colors duration-300"
        >
          확인
        </button>
      </div>
    </div>,
    document.body,
  );
}
