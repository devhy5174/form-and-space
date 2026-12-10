/**
 * Modal — HY STUDIO 공통 모달 컴포넌트
 *
 * Props:
 *   title        — 헤더에 표시되는 제목 (string)
 *   children     — 본문 콘텐츠 (ReactNode, 긴 텍스트는 내부 스크롤 처리)
 *   onClose      — 닫기 핸들러 (backdrop 클릭 / ESC / 버튼 모두 호출)
 *   confirmLabel — 확인 버튼 텍스트 (기본값: '확인')
 *
 * 의존성:
 *   - React (useEffect, useRef, createPortal)
 *   - index.css: .modal-enter 애니메이션 클래스
 *
 * 사용하는 디자인 토큰:
 *   bg-surface, text-primary, text-secondary, border-black/8,
 *   bg-primary, text-surface, bg-secondary
 *
 * 다른 프로젝트로 가져갈 때 필요한 파일:
 *   - 이 파일 (Modal.tsx)
 *   - index.css 의 .modal-enter 키프레임/클래스
 */

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export interface ModalProps {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  confirmLabel?: string;
}

export default function Modal({ title, children, onClose, confirmLabel = '확인' }: ModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // 열릴 때 닫기 버튼에 포커스, 닫힐 때 이전 포커스 복원
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => { prev?.focus(); };
  }, []);

  // 배경 스크롤 방지
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // ESC 키 닫기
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
      aria-labelledby="modal-title"
    >
      {/* 배경 (클릭 시 닫기) */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 모달 패널 */}
      <div className="modal-enter relative bg-surface w-full max-w-lg flex flex-col max-h-[82vh]">

        {/* 헤더 */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-black/8 shrink-0">
          <h2
            id="modal-title"
            className="font-display font-semibold text-base text-primary pr-4 leading-snug"
          >
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="shrink-0 w-8 h-8 flex items-center justify-center text-secondary hover:text-primary transition-colors duration-200"
            aria-label="닫기"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* 바디 — 긴 콘텐츠 내부 스크롤 */}
        <div className="overflow-y-auto flex-1 px-6 py-5">
          {children}
        </div>

        {/* 푸터 */}
        <div className="shrink-0 px-6 pt-4 pb-6 border-t border-black/8">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-primary text-surface py-3 font-display font-medium text-sm tracking-wide hover:bg-secondary hover:text-surface/85 transition-colors duration-300"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
