import { useState, useEffect, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGES } from '../data/images';
import { SITE } from '../data/site';

const INTERVAL = 6000;

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((index: number) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 1000);
  }, [animating]);

  const goPrev = () => goTo((current - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  const goNext = useCallback(() => goTo((current + 1) % HERO_IMAGES.length), [current, goTo]);

  // 자동 슬라이드
  useEffect(() => {
    const timer = setInterval(goNext, INTERVAL);
    return () => clearInterval(timer);
  }, [goNext]);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] overflow-hidden"
      aria-label="히어로 슬라이드"
    >
      {/* 이미지 레이어 */}
      {HERO_IMAGES.map((img, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
          aria-hidden={i !== current}
        >
          <img
            src={img.src}
            alt={img.alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'auto'}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

      {/* 콘텐츠 */}
      <div className="absolute inset-0 flex flex-col justify-end">
        <div className="page-container pb-20 md:pb-24">
          <div className="max-w-2xl">
            <p className="text-xs text-surface/60 font-display tracking-[0.3em] mb-5">
              {SITE.name}
            </p>
            <h1 className="font-display font-light text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-surface leading-[1.1] tracking-tight">
              Spaces for<br />Better Living.
            </h1>
            <p className="mt-5 text-sm md:text-base text-surface/70 font-body leading-relaxed">
              {SITE.tagline}
            </p>
            <button
              type="button"
              onClick={scrollToProjects}
              className="mt-8 inline-flex items-center gap-2.5 text-sm font-display font-medium text-surface/80 border-b border-surface/30 pb-0.5 hover:text-surface hover:border-surface transition-colors duration-300 group"
            >
              프로젝트 보기
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* 슬라이드 컨트롤 */}
      <div className="absolute bottom-8 right-0 page-container flex items-center justify-end gap-6">

        {/* 슬라이드 번호 */}
        <span className="font-display text-xs text-surface/50 tabular-nums">
          {String(current + 1).padStart(2, '0')} / {String(HERO_IMAGES.length).padStart(2, '0')}
        </span>

        {/* Prev / Next */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="이전 슬라이드"
            className="w-9 h-9 border border-surface/30 flex items-center justify-center text-surface/60 hover:text-surface hover:border-surface/60 transition-colors duration-300"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="다음 슬라이드"
            className="w-9 h-9 border border-surface/30 flex items-center justify-center text-surface/60 hover:text-surface hover:border-surface/60 transition-colors duration-300"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* 도트 인디케이터 */}
        <div className="flex gap-1.5">
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`슬라이드 ${i + 1}`}
              className={`h-0.5 transition-all duration-500 ${
                i === current ? 'w-8 bg-surface' : 'w-3 bg-surface/35 hover:bg-surface/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
