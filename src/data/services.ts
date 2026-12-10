import type { Service, ProcessStep } from '../types';

export const SERVICES: Service[] = [
  {
    id:          'residential',
    en:          'Residential',
    ko:          '주거 공간',
    description: '아파트, 단독주택, 빌라 등 생활 공간의 인테리어 디자인 및 시공. 거주자의 생활 패턴과 취향을 반영한 개인화된 공간을 설계합니다.',
  },
  {
    id:          'commercial',
    en:          'Commercial',
    ko:          '상업 공간',
    description: '카페, 레스토랑, 오피스, 쇼룸 등 비즈니스를 위한 공간 디자인. 브랜드 정체성을 공간 언어로 번역하여 고객 경험을 디자인합니다.',
  },
  {
    id:          'space-planning',
    en:          'Space Planning',
    ko:          '공간 설계',
    description: '건물 신축 또는 리노베이션을 위한 공간 계획 및 건축 설계. 기능과 심미성을 균형 있게 고려한 최적의 공간 구성을 제안합니다.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step:        '01',
    title:       '상담',
    description: '프로젝트 개요와 예산, 일정을 파악하고 클라이언트의 취향과 요구사항을 심층 인터뷰합니다.',
  },
  {
    step:        '02',
    title:       '디자인 및 설계',
    description: '공간 분석과 컨셉 개발을 거쳐 도면과 3D 시각화 자료를 제작합니다. 소재와 색채 계획을 확정합니다.',
  },
  {
    step:        '03',
    title:       '시공',
    description: '검증된 협력 업체와 함께 설계 의도를 정확하게 구현합니다. 현장 감리를 통해 품질을 관리합니다.',
  },
  {
    step:        '04',
    title:       '공간 완성',
    description: '최종 점검과 스타일링을 완료하고 공간을 인도합니다. 완공 후에도 유지관리를 지원합니다.',
  },
];
