import { PenLine, Hammer, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ABOUT_IMAGE, ABOUT_IMAGE_2 } from '../data/images';

const FEATURES = [
  {
    icon:  <PenLine size={22} strokeWidth={1.5} />,
    title: '맞춤 설계',
    desc:  '라이프스타일을 반영한 1:1 공간 설계',
  },
  {
    icon:  <Hammer size={22} strokeWidth={1.5} />,
    title: '직접 시공',
    desc:  '검증된 협력사와 꼼꼼한 현장 감리',
  },
  {
    icon:  <ShieldCheck size={22} strokeWidth={1.5} />,
    title: 'AS 보장',
    desc:  '완공 후 지속적인 관리와 지원',
  },
] as const;

export default function About() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="section-padding bg-background">
      <div className="page-container">

        {/* 섹션 레이블 */}
        <div className="reveal">
          <span className="text-xs text-secondary font-display tracking-[0.3em]">ABOUT US</span>
        </div>

        {/* ── 이미지 + 텍스트 ──
            모바일: 1열
            태블릿(md): 2열 50:50, 상단 정렬, 겹침 이미지 숨김
            데스크톱(lg): 12열 7:5, 겹침 이미지 표시
        */}
        <div className="mt-6 md:mt-8 lg:mt-16 grid md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-10 lg:gap-16 items-start">

          {/* 이미지 블록 */}
          <div className="lg:col-span-7 reveal reveal-delay-1">
            <div className="relative">
              <img
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              {/* 보조 중첩 이미지 — 태블릿 이상 표시 */}
              <div className="hidden md:block absolute -bottom-4 -right-4 lg:-bottom-8 lg:-right-8 w-2/5 border-4 border-background">
                <img
                  src={ABOUT_IMAGE_2.src}
                  alt={ABOUT_IMAGE_2.alt}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>
            </div>
          </div>

          {/* 텍스트 블록 */}
          <div className="lg:col-span-5">
            <h2 className="reveal reveal-delay-2 font-display font-light text-[1.75rem] md:text-3xl lg:text-4xl text-primary leading-tight tracking-tight break-keep">
              공간은 삶을<br />반영합니다.
            </h2>

            <div className="mt-4 md:mt-5 space-y-3 md:space-y-4 reveal reveal-delay-3">
              <p className="text-sm text-secondary leading-[1.75] md:leading-[1.85] break-keep">
                FORM & SPACE는 형태와 공간 사이의 관계를 탐구하는 건축·인테리어 디자인 스튜디오입니다. 우리는 아름다운 공간이 삶의 질을 근본적으로 바꿀 수 있다고 믿습니다.
              </p>
              <p className="text-sm text-secondary leading-[1.75] md:leading-[1.85] break-keep">
                과도한 장식보다 소재 본연의 질감과 자연광을 중시합니다. 공간을 사용하는 사람의 행동 패턴과 감정적 경험을 분석해, 기능적으로 완성되면서도 감각적으로 조화로운 공간을 설계합니다.
              </p>
            </div>
          </div>
        </div>

        {/* ── 스튜디오 특징 — 섹션 전체 너비 3열 ──
            모바일·태블릿·데스크톱 모두 전체 너비 사용
        */}
        <div className="mt-8 md:mt-10 reveal reveal-delay-4 border-t border-black/8 pt-6">
          <div className="grid grid-cols-3 gap-2 md:gap-10 lg:gap-6">
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center text-center gap-2.5">
                <span className="text-accent">{icon}</span>
                <div>
                  <p className="font-display font-semibold text-[0.8125rem] text-primary leading-none">
                    {title}
                  </p>
                  <p className="mt-1.5 text-[0.6875rem] md:text-xs text-secondary leading-[1.6] break-keep">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
