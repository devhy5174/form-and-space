import { Phone, MessageCircle, Mail, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SITE } from '../data/site';
import { type LinkId } from '../data/links';
import { useDemoModal } from '../hooks/useDemoModal';
import DemoModal from '../components/ui/DemoModal';

interface ContactItem {
  id:         LinkId;
  icon:       React.ReactElement;
  label:      string;   // 상담 유형 (보조, 작은 텍스트)
  primary:    string;   // 행동 문구 / 주요 연락처 (강조)
  secondary?: string;   // 실제 연락처 주소 (보조)
  meta:       string;   // 운영 시간 / 응답 안내
}

const CONTACT_ITEMS: ContactItem[] = [
  {
    id:       'tel',
    icon:     <Phone size={18} strokeWidth={1.5} />,
    label:    '전화 상담',
    primary:  SITE.business.tel,
    meta:     '평일 10:00 — 18:00',
  },
  {
    id:        'kakao',
    icon:      <MessageCircle size={18} strokeWidth={1.5} />,
    label:     '카카오톡 상담',
    primary:   '채팅으로 상담하기',
    secondary: SITE.business.kakao,
    meta:      '빠른 답변',
  },
  {
    id:        'email',
    icon:      <Mail size={18} strokeWidth={1.5} />,
    label:     '이메일 문의',
    primary:   '프로젝트 문의하기',
    secondary: SITE.business.email,
    meta:      '2영업일 내 답변',
  },
];

export default function Contact() {
  const ref = useScrollReveal<HTMLElement>();
  const { activeLink, handleLinkClick, closeModal } = useDemoModal();

  return (
    <section id="contact" ref={ref} className="section-padding bg-primary">
      <div className="page-container">

        <div className="grid md:grid-cols-12 gap-8 md:gap-16">

          {/* ── 왼쪽: 카피 ── */}
          <div className="md:col-span-5">

            <div className="reveal">
              {/* text-accent(#A89B89) on #242424 → 5.5:1 ✓ AA */}
              <span className="text-xs text-accent font-display tracking-[0.3em]">CONTACT</span>
            </div>

            {/* text-background(#F5F3EF) on #242424 → 14.3:1 ✓ AAA */}
            <h2 className="reveal reveal-delay-1 mt-4 md:mt-5 font-display font-light text-[1.75rem] md:text-4xl text-background leading-tight tracking-tight">
              새로운 공간,<br />함께 시작해요.
            </h2>

            {/* text-background/70 → 약 9:1 ✓ AA */}
            <p className="reveal reveal-delay-2 mt-4 md:mt-5 text-sm text-background/70 leading-[1.75] md:leading-[1.85]">
              공간에 대한 고민부터 구체적인 시공 계획까지,<br className="hidden sm:block" />
              편하게 문의해 주세요.
            </p>

            {/* 임시 데이터 안내 — 의도적으로 낮은 대비 (decorative) */}
            <p className="reveal reveal-delay-3 mt-3 text-xs text-background/35 italic">
              * 현재 표시된 연락처는 임시 정보입니다.
            </p>
          </div>

          {/* ── 오른쪽: 상담 수단 ── */}
          <div className="md:col-span-7 md:pl-4">

            {CONTACT_ITEMS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={[
                  `reveal reveal-delay-${i + 2}`,
                  'group w-full flex items-center gap-4 md:gap-5',
                  'py-4 md:py-5',
                  'border-t border-white/10',
                  'text-left cursor-pointer',
                  // hover: 배경 은은하게 밝아짐
                  'hover:bg-white/5',
                  'focus-visible:outline-none focus-visible:bg-white/5',
                  // 가로 여백을 컨테이너 끝까지 확장
                  '-mx-4 px-4 md:-mx-6 md:px-6',
                  'transition-colors duration-300',
                ].join(' ')}
              >
                {/* 아이콘 — 평소 accent, hover 시 밝아짐 */}
                <span className="shrink-0 text-accent group-hover:text-background/80 transition-colors duration-300">
                  {item.icon}
                </span>

                {/* 텍스트 위계 */}
                <div className="flex-1 min-w-0">
                  {/* 상담 유형 — accent, 작고 간격 넓게 */}
                  <p className="text-[11px] text-accent font-display tracking-[0.18em] leading-none mb-1">
                    {item.label}
                  </p>
                  {/* 주요 행동 문구 / 연락처 — 가장 밝고 크게 */}
                  <p className="text-[0.9375rem] leading-snug text-background font-display font-medium">
                    {item.primary}
                  </p>
                  {/* 실제 연락처 주소 — 보조 */}
                  {item.secondary && (
                    <p className="mt-0.5 text-xs text-background/50 truncate">
                      {item.secondary}
                    </p>
                  )}
                </div>

                {/* 운영 시간 + 화살표 */}
                <div className="shrink-0 flex flex-col items-end gap-1.5">
                  <span className="text-[11px] text-background/50 font-display hidden sm:block leading-none">
                    {item.meta}
                  </span>
                  <ArrowRight
                    size={14}
                    className="text-background/40 group-hover:text-background group-hover:translate-x-1 transition-all duration-300"
                  />
                </div>
              </button>
            ))}

            {/* 하단 구분선 */}
            <div className="border-t border-white/10" />

            {/* 주소 */}
            <div className="reveal mt-5 md:mt-6">
              <p className="text-[11px] text-accent font-display tracking-[0.18em] mb-2">STUDIO</p>
              <address className="not-italic text-sm text-background/55 leading-relaxed whitespace-pre-line">
                {SITE.business.address}
              </address>
            </div>

          </div>
        </div>
      </div>

      {/* 하단 슬로건 */}
      <div className="page-container mt-10 md:mt-20 pt-6 md:pt-8 border-t border-white/[0.07]">
        <p className="reveal font-display font-light text-xl md:text-3xl text-background/15 tracking-tight">
          {SITE.slogan}
        </p>
      </div>

      {activeLink && <DemoModal link={activeLink} onClose={closeModal} />}
    </section>
  );
}
