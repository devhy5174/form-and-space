// Unsplash 임시 이미지 — 가상 프로젝트 참고용
// 출처: unsplash.com / 운영 시 실제 촬영본으로 교체 필요
// CDN ID 검증일: 2026-12-10

const BASE = 'https://images.unsplash.com/photo';

function unsplash(id: string, w = 1920, h = 1080) {
  return `${BASE}-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}

// Hero — 화면 전체 가득 채우는 고급 인테리어 (3장)
// 모두 images.unsplash.com (비프리미엄) 검증 완료
export const HERO_IMAGES = [
  {
    // vIbxvHj9m9g — 자연광이 가득한 미니멀 거실 (창문)
    src:  unsplash('1724582586529-62622e50c0b3', 1920, 1080),
    srcS: unsplash('1724582586529-62622e50c0b3', 768, 1024),
    alt:  '자연광이 가득한 미니멀 거실',
  },
  {
    // iFVuDQZAxFc — 소파와 꽃병이 있는 미니멀 리빙 스페이스
    src:  unsplash('1637412816281-f80ec9948fea', 1920, 1080),
    srcS: unsplash('1637412816281-f80ec9948fea', 768, 1024),
    alt:  '소파와 조형물이 있는 미니멀 거실',
  },
  {
    // CCQi3pV95k0 — 모던 시팅 공간
    src:  unsplash('1762544968153-b9b47435fefd', 1920, 1080),
    srcS: unsplash('1762544968153-b9b47435fefd', 768, 1024),
    alt:  '모던 시팅 공간',
  },
] as const;

// About — 소재 디테일 / 공간 분위기
export const ABOUT_IMAGE = {
  // 9uH-hM0VwPg — 천연 목재 테이블 디테일
  src: unsplash('1523755231516-e43fd2e8dca5', 1200, 900),
  alt: '천연 오크 소재 디테일',
};

export const ABOUT_IMAGE_2 = {
  // 2cfj0Y5ch00 — 자연광과 목재의 컨템포러리 공간
  src: unsplash('1772797583328-f83bc3f94f80', 800, 1000),
  alt: '자연광이 흐르는 컨템포러리 리빙 스페이스',
};

// Projects
export const PROJECT_IMAGES = {
  seongsuResidence: {
    // mGI8b4KFoFM — 가구와 자연광의 리빙 에어리어
    src: unsplash('1691036561573-4b76998b60de', 1200, 800),
    alt: '자연 소재를 활용한 단독주택 거실',
  },
  itaewonCafe: {
    // 0HTG77dXHyY — 커브형 목재 테이블의 넓은 공간
    src: unsplash('1644072267093-cbbfdb74303c', 1200, 800),
    alt: '곡선형 목재와 자연광의 카페 인테리어',
  },
  mapoArchitecture: {
    // JRIQapVcC-Y — 수공간을 활용한 콘크리트 건축
    src: unsplash('1795991756960-8a40f798d8e9', 1200, 800),
    alt: '수공간을 활용한 콘크리트 건축 외관',
  },
  gangnamOffice: {
    // knVcZCTAq0Q — 식물과 넓은 창이 있는 카페/오피스
    src: unsplash('1773927005455-8efc55a8d512', 1200, 800),
    alt: '개방형 크리에이티브 오피스 공간',
  },
} as const;
