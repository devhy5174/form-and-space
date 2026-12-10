/**
 * NavDrawer — HY STUDIO 공통 사이드 드로어 컴포넌트
 *
 * Props:
 *   open     — 열림 여부
 *   onClose  — 닫기 핸들러 (오버레이 클릭 / ESC / 외부 버튼 모두 호출)
 *   children — 드로어 패널 내부 콘텐츠 (헤더·메뉴·푸터 영역 전체)
 *
 * 의존성:
 *   - React (useEffect, useRef, createPortal)
 *   - index.css: .nav-drawer-panel 트랜지션 클래스
 *
 * 사용하는 디자인 토큰:
 *   bg-primary
 *
 * 다른 프로젝트로 가져갈 때 필요한 파일:
 *   - 이 파일 (NavDrawer.tsx)
 *   - index.css 의 .nav-drawer-panel, .drawer-item-in 클래스
 */

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function NavDrawer({ open, onClose, children }: NavDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // ESC 키 닫기
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  // 배경 스크롤 방지
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // 열릴 때 패널에 포커스
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => panelRef.current?.focus(), 50);
    return () => clearTimeout(timer);
  }, [open]);

  // 뷰포트 리사이즈 → md 이상에서 열려 있으면 닫기
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768 && open) onClose();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open, onClose]);

  return createPortal(
    <div
      className={`fixed inset-0 z-[150] flex ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      {/* 왼쪽 20% — 블러 + 딤 오버레이 */}
      <div
        className={`flex-1 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? 'opacity-100 bg-black/40 pointer-events-auto' : 'opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 오른쪽 80% — 드로어 패널 */}
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`nav-drawer-panel w-[80%] h-full bg-background flex flex-col outline-none ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="네비게이션 메뉴"
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
