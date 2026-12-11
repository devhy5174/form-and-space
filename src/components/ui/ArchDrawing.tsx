import { useEffect, useRef } from 'react';

interface ArchDrawingProps {
  className?: string;
  speed?: number;
}

const S  = 'var(--color-secondary)';
const A  = 'var(--color-accent)';
const BG = 'var(--color-background)';

export default function ArchDrawing({ className = '', speed = 1 }: ArchDrawingProps) {
  const ref  = useRef<SVGSVGElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    // 각 경로의 실제 길이로 dasharray/dashoffset 설정 → 일정한 드로잉 속도 보장
    svg.querySelectorAll<SVGGeometryElement>('.arch-draw').forEach((el) => {
      try {
        const len = Math.ceil(el.getTotalLength());
        el.style.strokeDasharray  = `${len}`;
        el.style.strokeDashoffset = `${len}`;
      } catch {
        (el as unknown as HTMLElement).style.strokeDasharray  = '2000';
        (el as unknown as HTMLElement).style.strokeDashoffset = '2000';
      }
    });

    if (!('IntersectionObserver' in window)) {
      svg.dataset.visible = '1';
      return;
    }

    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done.current) {
          done.current = true;
          svg.dataset.visible = '1';
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(svg);
    return () => obs.disconnect();
  }, []);

  const t = (delay: number, dur: number): React.CSSProperties => ({
    '--arch-delay': `${delay / speed}s`,
    '--arch-dur':   `${dur   / speed}s`,
  } as React.CSSProperties);

  return (
    <svg
      ref={ref}
      viewBox="0 0 200 200"
      fill="none"
      className={`arch-drawing${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      {/* ── Phase 1: 외벽 외곽선 (0–0.65s) ── */}
      <rect
        x="4" y="4" width="192" height="192"
        stroke={S} strokeWidth="2"
        className="arch-draw arch-p1" style={t(0, 0.65)}
      />

      {/* ── Phase 2: 내벽선 (0.5–1.1s) ── */}
      <rect
        x="11" y="11" width="178" height="178"
        stroke={S} strokeWidth="1" strokeOpacity="0.6"
        className="arch-draw arch-p2" style={t(0.5, 0.6)}
      />

      {/* ── 창문 / 문 컷아웃 ── 벽 선 위에 배경색으로 개구부 표현 */}
      <rect x="2"  y="22"  width="11" height="34" fill={BG} />
      <rect x="2"  y="65"  width="11" height="33" fill={BG} />
      <rect x="90" y="188" width="74" height="10" fill={BG} />
      <rect x="188" y="167" width="10" height="26" fill={BG} />

      {/* ── Phase 3: 창문 + 문 (0.88–1.3s) ── */}

      {/* 왼쪽 창문 1 (y 22–56) */}
      <line x1="4"   y1="22"    x2="11"   y2="22"    stroke={S} strokeWidth="1.2" className="arch-draw arch-p3" style={t(0.88, 0.09)} />
      <line x1="4"   y1="56"    x2="11"   y2="56"    stroke={S} strokeWidth="1.2" className="arch-draw arch-p3" style={t(1.00, 0.09)} />
      <line x1="6.3" y1="22"    x2="6.3"  y2="56"    stroke={A} strokeWidth="0.75" strokeOpacity="0.9" className="arch-draw arch-p3" style={t(0.92, 0.22)} />
      <line x1="8.8" y1="22"    x2="8.8"  y2="56"    stroke={A} strokeWidth="0.75" strokeOpacity="0.9" className="arch-draw arch-p3" style={t(0.97, 0.22)} />

      {/* 왼쪽 창문 2 (y 65–98) */}
      <line x1="4"   y1="65"    x2="11"   y2="65"    stroke={S} strokeWidth="1.2" className="arch-draw arch-p3" style={t(1.03, 0.09)} />
      <line x1="4"   y1="98"    x2="11"   y2="98"    stroke={S} strokeWidth="1.2" className="arch-draw arch-p3" style={t(1.14, 0.09)} />
      <line x1="6.3" y1="65"    x2="6.3"  y2="98"    stroke={A} strokeWidth="0.75" strokeOpacity="0.9" className="arch-draw arch-p3" style={t(1.07, 0.21)} />
      <line x1="8.8" y1="65"    x2="8.8"  y2="98"    stroke={A} strokeWidth="0.75" strokeOpacity="0.9" className="arch-draw arch-p3" style={t(1.12, 0.21)} />

      {/* 하단 슬라이딩 도어 (x 90–164) */}
      <line x1="90"  y1="189"   x2="90"   y2="196"   stroke={S} strokeWidth="1.2" className="arch-draw arch-p3" style={t(1.06, 0.09)} />
      <line x1="164" y1="189"   x2="164"  y2="196"   stroke={S} strokeWidth="1.2" className="arch-draw arch-p3" style={t(1.19, 0.09)} />
      <line x1="127" y1="189"   x2="127"  y2="196"   stroke={S} strokeWidth="0.6" strokeOpacity="0.5" className="arch-draw arch-p3" style={t(1.22, 0.07)} />
      <line x1="90"  y1="191.3" x2="164"  y2="191.3" stroke={A} strokeWidth="0.75" strokeOpacity="0.9" className="arch-draw arch-p3" style={t(1.09, 0.24)} />
      <line x1="90"  y1="193.8" x2="164"  y2="193.8" stroke={A} strokeWidth="0.75" strokeOpacity="0.9" className="arch-draw arch-p3" style={t(1.14, 0.24)} />

      {/* 오른쪽 문 (y 167–193, 아크 반지름 26) */}
      <line x1="189" y1="167"   x2="163"  y2="167"   stroke={S} strokeWidth="0.9" strokeOpacity="0.9" className="arch-draw arch-p3" style={t(1.16, 0.18)} />
      <path d="M 189,193 A 26,26,0,0,0,163,167"       stroke={S} strokeWidth="0.75" strokeOpacity="0.5" className="arch-draw arch-p3" style={t(1.26, 0.26)} />

      {/* ── Phase 4: 러그 — 오파시티 페이드 (1.35s) ── */}
      <rect
        x="22" y="22" width="150" height="150" rx="4"
        stroke={A} strokeWidth="0.75" strokeOpacity="0.4"
        strokeDasharray="4 6"
        className="arch-p4" style={t(1.35, 0.5)}
      />

      {/* ── Phase 5: 소파 L자 외곽선 (1.65–2.5s) ── */}
      <path
        d="M 15,15 H 112 V 50 H 50 V 132 H 15 Z"
        stroke={S} strokeWidth="1.3"
        className="arch-draw arch-p5" style={t(1.65, 0.85)}
      />

      {/* ── Phase 6: 소파 등받이 + 팔걸이 (2.28–2.7s) ── */}
      <path d="M 27,27 H 112" stroke={S} strokeWidth="0.85" strokeOpacity="0.8" className="arch-draw arch-p6" style={t(2.28, 0.28)} />
      <path d="M 27,27 V 132" stroke={S} strokeWidth="0.85" strokeOpacity="0.8" className="arch-draw arch-p6" style={t(2.38, 0.33)} />
      <path d="M 101,27 V 50" stroke={S} strokeWidth="0.75" strokeOpacity="0.6" className="arch-draw arch-p6" style={t(2.52, 0.12)} />
      <path d="M 27,122 H 50" stroke={S} strokeWidth="0.75" strokeOpacity="0.6" className="arch-draw arch-p6" style={t(2.57, 0.12)} />

      {/* ── Phase 7: 쿠션 구분선 (2.68–2.92s) ── */}
      {/* 수평 팔 쿠션 (x 27–101 → 3구간) */}
      <line x1="52" y1="27" x2="52" y2="50" stroke={S} strokeWidth="0.5" strokeOpacity="0.4" className="arch-draw arch-p7" style={t(2.68, 0.1)} />
      <line x1="77" y1="27" x2="77" y2="50" stroke={S} strokeWidth="0.5" strokeOpacity="0.4" className="arch-draw arch-p7" style={t(2.73, 0.1)} />
      {/* 수직 팔 쿠션 (y 27–122 → 3구간) */}
      <line x1="27" y1="58" x2="50" y2="58" stroke={S} strokeWidth="0.5" strokeOpacity="0.4" className="arch-draw arch-p7" style={t(2.76, 0.1)} />
      <line x1="27" y1="90" x2="50" y2="90" stroke={S} strokeWidth="0.5" strokeOpacity="0.4" className="arch-draw arch-p7" style={t(2.81, 0.1)} />

      {/* ── Phase 8: 커피 테이블 (2.88–3.3s) ── */}
      <rect
        x="83" y="82" width="52" height="43"
        stroke={S} strokeWidth="1"
        className="arch-draw arch-p8" style={t(2.88, 0.38)}
      />
      {/* 테이블 위 소품 */}
      <circle cx="109" cy="103" r="4.5" stroke={A} strokeWidth="0.75" strokeOpacity="0.6" className="arch-draw arch-p8" style={t(3.12, 0.18)} />

      {/* ── Phase 9: 1인 소파 (암체어) 2개 (3.2–3.65s) ── */}
      <rect x="148" y="56"  width="35" height="35" stroke={S} strokeWidth="1"    className="arch-draw arch-p9" style={t(3.20, 0.3)} />
      <line x1="172" y1="56"  x2="172" y2="91"   stroke={S} strokeWidth="0.75" strokeOpacity="0.65" className="arch-draw arch-p9" style={t(3.38, 0.14)} />
      <rect x="148" y="118" width="35" height="35" stroke={S} strokeWidth="1"    className="arch-draw arch-p9" style={t(3.28, 0.3)} />
      <line x1="172" y1="118" x2="172" y2="153"  stroke={S} strokeWidth="0.75" strokeOpacity="0.65" className="arch-draw arch-p9" style={t(3.46, 0.14)} />

      {/* ── Phase 10: 사이드 테이블 + 세부 가구 (3.62–4.05s) ── */}
      {/* 의자 사이 원형 사이드 테이블 */}
      <circle cx="162" cy="105" r="10"  stroke={S} strokeWidth="0.8"  strokeOpacity="0.75" className="arch-draw arch-p10" style={t(3.62, 0.22)} />
      {/* 소형 원형 소품 (하단 의자 옆) */}
      <circle cx="140" cy="161" r="6"   stroke={A} strokeWidth="0.75" strokeOpacity="0.6"  className="arch-draw arch-p10" style={t(3.72, 0.16)} />
      {/* 상단 콘솔 (소파 오른쪽, 위쪽 내벽 접함) */}
      <rect x="115" y="12"  width="37" height="8"  stroke={A} strokeWidth="0.75" strokeOpacity="0.55" className="arch-draw arch-p10" style={t(3.78, 0.2)} />
      {/* 왼쪽 벽 책장 (소파 아래 공간) */}
      <rect x="11"  y="142" width="15" height="38" stroke={A} strokeWidth="0.75" strokeOpacity="0.55" className="arch-draw arch-p10" style={t(3.82, 0.22)} />
      <line x1="11" y1="154" x2="26" y2="154"     stroke={A} strokeWidth="0.5"  strokeOpacity="0.4"  className="arch-draw arch-p10" style={t(3.92, 0.1)} />
      <line x1="11" y1="166" x2="26" y2="166"     stroke={A} strokeWidth="0.5"  strokeOpacity="0.4"  className="arch-draw arch-p10" style={t(3.96, 0.1)} />

      {/* ── Phase 11: 치수선 (4.05–4.45s) ── */}
      {/* 하단 폭 치수 */}
      <line x1="4"   y1="197" x2="196" y2="197" stroke={A} strokeWidth="0.5" strokeOpacity="0.38" className="arch-draw arch-p11" style={t(4.05, 0.33)} />
      <line x1="4"   y1="195" x2="4"   y2="199" stroke={A} strokeWidth="0.5" strokeOpacity="0.38" className="arch-draw arch-p11" style={t(4.05, 0.08)} />
      <line x1="196" y1="195" x2="196" y2="199" stroke={A} strokeWidth="0.5" strokeOpacity="0.38" className="arch-draw arch-p11" style={t(4.30, 0.08)} />
      {/* 오른쪽 높이 치수 */}
      <line x1="197" y1="4"   x2="197" y2="196" stroke={A} strokeWidth="0.5" strokeOpacity="0.38" className="arch-draw arch-p11" style={t(4.12, 0.33)} />
      <line x1="195" y1="4"   x2="199" y2="4"   stroke={A} strokeWidth="0.5" strokeOpacity="0.38" className="arch-draw arch-p11" style={t(4.12, 0.08)} />
      <line x1="195" y1="196" x2="199" y2="196" stroke={A} strokeWidth="0.5" strokeOpacity="0.38" className="arch-draw arch-p11" style={t(4.30, 0.08)} />
    </svg>
  );
}
