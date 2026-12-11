import { House, Building2, DraftingCompass } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SERVICES, PROCESS_STEPS } from '../data/services';
import ArchDrawing from '../components/ui/ArchDrawing';
import type { LucideIcon } from 'lucide-react';

const SERVICE_ICONS: Record<string, LucideIcon> = {
  residential:      House,
  commercial:       Building2,
  'space-planning': DraftingCompass,
};

export default function Services() {
  const servicesRef = useScrollReveal<HTMLElement>();
  const processRef  = useScrollReveal<HTMLElement>();

  return (
    <>
      {/* ── SERVICES ── */}
      <section id="services" ref={servicesRef} className="section-padding bg-background">
        <div className="page-container">

          <div className="reveal">
            <span className="text-xs text-secondary font-display tracking-[0.3em]">SERVICES</span>
          </div>

          <div className="mt-6 md:mt-12 grid md:grid-cols-12 gap-5 md:gap-0">

            {/* 왼쪽 타이틀 + 소개 문구 + SVG 인터랙션 */}
            <div className="md:col-span-4 reveal reveal-delay-1">

              {/* 타이틀 행: 모바일에서 h2 왼쪽 + 소형 SVG 오른쪽 */}
              <div className="flex items-start gap-4 md:block">
                <h2 className="flex-1 min-w-0 font-display font-light text-[1.75rem] md:text-4xl text-primary leading-tight tracking-tight break-keep">
                  당신의 공간을<br />함께 만듭니다.
                </h2>
                {/* 모바일 전용: 타이틀 옆 소형 도면 (치수선 숨김) */}
                <ArchDrawing className="arch-sm shrink-0 w-[88px] mt-0.5 md:hidden" />
              </div>

              <p className="mt-4 md:mt-5 text-sm text-secondary leading-[1.75] md:leading-[1.85] break-keep max-w-[18rem]">
                일상의 공간부터 브랜드의 공간까지,<br />
                목적과 라이프스타일에 맞는 공간을 설계합니다.
              </p>

              {/* 데스크톱 전용: 소개 문구 아래 전체 도면 */}
              <ArchDrawing className="hidden md:block mt-8 w-full max-w-[230px]" />
            </div>

            {/* 오른쪽 서비스 목록 */}
            <div className="md:col-span-8 md:pl-16">
              {SERVICES.map((service, i) => {
                const Icon = SERVICE_ICONS[service.id];
                return (
                  <div
                    key={service.id}
                    className={`reveal reveal-delay-${i + 2} group flex items-start gap-5 py-5 md:py-7 border-t border-black/8 ${
                      i === SERVICES.length - 1 ? 'border-b' : ''
                    }`}
                  >
                    {/* 번호 */}
                    <span className="font-display text-xs text-secondary/40 mt-1 w-5 shrink-0 tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    {/* 아이콘 + 텍스트 */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 md:gap-4">
                        <span className="text-accent shrink-0">
                          <Icon size={36} strokeWidth={1.5} />
                        </span>
                        <div className="flex items-baseline gap-2 md:gap-2.5">
                          <h3 className="font-display font-medium text-lg md:text-2xl text-primary tracking-tight">
                            {service.en}
                          </h3>
                          <span className="text-sm text-secondary">— {service.ko}</span>
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-secondary leading-[1.75] md:leading-[1.9] max-w-lg break-keep">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* ── PROCESS ── bg-surface(#FFF)로 SERVICES(#F5F3EF)와 명확하게 구분 */}
      <section id="process" ref={processRef} className="section-padding bg-surface">
        <div className="page-container">

          {/* 헤더 */}
          <div className="reveal">
            <span className="text-xs text-secondary font-display tracking-[0.3em]">PROCESS</span>
          </div>
          <h2 className="reveal reveal-delay-1 mt-3 font-display font-light text-[1.75rem] md:text-4xl text-primary leading-tight tracking-tight">
            공간이 완성되기까지.
          </h2>

          {/* ── 데스크톱 / 태블릿: 가로 4단계 타임라인 ── */}
          <div className="hidden md:block mt-8 lg:mt-11">

            {/* 타임라인 트랙 — 단일 연속선 위에 연결점 배치 (추후 선 애니메이션 적용 가능한 구조) */}
            <div className="relative reveal reveal-delay-2">
              {/* 왼쪽 끝 → 오른쪽 끝 연속 선 */}
              <div className="absolute top-[3px] inset-x-0 h-px bg-accent/35" />
              {/* 연결점 */}
              <div className="relative z-10 flex">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.step} className="flex-1">
                    <div className="w-[7px] h-[7px] rounded-full border border-accent bg-surface" />
                  </div>
                ))}
              </div>
            </div>

            {/* 단계별 콘텐츠 */}
            <div className="flex mt-6">
              {PROCESS_STEPS.map((step, i) => (
                <div
                  key={step.step}
                  className="flex-1 pr-6 reveal"
                  style={{ transitionDelay: `${(i + 3) * 0.1}s` }}
                >
                  <span className="font-display font-light text-4xl lg:text-[3rem] text-black/[0.15] leading-none select-none">
                    {step.step}
                  </span>
                  <h3 className="mt-3 font-display font-medium text-sm lg:text-base text-primary break-keep">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs text-secondary leading-[1.75] break-keep">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── 모바일: 세로 타임라인 ── */}
          <div className="relative md:hidden mt-8">
            {/* 단일 연속선 — 첫 dot 중앙(top-[15px])에서 마지막 설명 하단(bottom-0)까지 */}
            <div className="absolute left-[3px] top-[15px] bottom-0 w-px bg-accent/35" aria-hidden="true" />

            {PROCESS_STEPS.map((step, i) => {
              const isLast = i === PROCESS_STEPS.length - 1;
              return (
                <div
                  key={step.step}
                  className={`relative flex gap-4 reveal ${!isLast ? 'pb-9' : ''}`}
                  style={{ transitionDelay: `${(i + 2) * 0.1}s` }}
                >
                  {/* 연결점 — pt-[11px]로 text-[2rem] 세로 중앙 정렬 */}
                  <div className="shrink-0 w-[7px] pt-[11px]">
                    <div className="relative z-10 w-[7px] h-[7px] rounded-full border border-accent bg-surface" />
                  </div>

                  {/* 콘텐츠 */}
                  <div className="flex-1 min-w-0">
                    <span className="font-display font-light text-[2rem] text-black/[0.15] leading-none select-none block">
                      {step.step}
                    </span>
                    <h3 className="mt-2 font-display font-medium text-sm text-primary break-keep">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-secondary leading-[1.8] break-keep">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </>
  );
}
