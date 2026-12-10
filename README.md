# FORM & SPACE — Portfolio Website

> HY STUDIO 제작 건축·인테리어 홈페이지 판매용 시안

---

## 개요

| 항목 | 내용 |
|---|---|
| 프로젝트 | FORM & SPACE 홈페이지 시안 |
| 유형 | HY STUDIO 판매용 포트폴리오 |
| 개발 기간 | 2026.12 |
| 개발자 | HY STUDIO |

---

## 기술 스택

| 분류 | 사용 기술 |
|---|---|
| Framework | React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Build | Vite |

---

## 주요 기능

- 반응형 레이아웃 (모바일 / 태블릿 / 데스크톱)
- 모바일 사이드 드로어 내비게이션
- 스크롤 애니메이션 (Scroll Reveal)
- 히어로 이미지 슬라이더
- 플로팅 상담 버튼
- 개인정보처리방침 · 이용약관 모달

---

## 섹션 구성

```
Hero       히어로 슬라이더
About      스튜디오 소개
Projects   프로젝트 갤러리
Services   서비스 소개 + 진행 프로세스
Contact    상담 문의
Footer     사업자 정보 · 정책 링크
```

---

## 로컬 실행

```bash
npm install
npm run dev
```

```bash
npm run build   # 빌드
npm run preview # 빌드 미리보기
```

---

## 디자인 토큰

```
background  #F5F3EF  (따뜻한 베이지)
surface     #FFFFFF
primary     #242424  (차콜)
secondary   #817B73  (웜 그레이)
accent      #A89B89  (웜 탄)
```

---

## 파일 구조

```
src/
├── components/
│   ├── layout/     Header, Footer
│   ├── motion/     FloatingContact
│   └── ui/         Modal, NavDrawer, DemoModal
├── data/           site, navigation, services, legal, links
├── hooks/          useScrollReveal, useDemoModal
├── sections/       Hero, About, Projects, Services, Contact
└── types/
```

---

*Designed & Built by HY STUDIO*
