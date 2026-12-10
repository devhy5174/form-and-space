export const DEMO_MODE = true;

export type LinkType = 'url' | 'tel' | 'mailto';

export interface LinkConfig {
  id: string;
  modalTitle: string;
  modalDesc: string;
  type: LinkType;
  href?: string;
  showInSNS: boolean;
}

export const SITE_LINKS = {
  tel: {
    id: 'tel',
    modalTitle: '전화 상담',
    modalDesc: '운영 시간 내 전화 상담으로 연결됩니다.\n평일 10:00 — 18:00',
    type: 'tel' as LinkType,
    href: undefined,
    showInSNS: false,
  },
  kakao: {
    id: 'kakao',
    modalTitle: '카카오톡 상담',
    modalDesc: '카카오톡 채널을 통해 편하게 문의하실 수 있습니다.',
    type: 'url' as LinkType,
    href: undefined,
    showInSNS: true,
  },
  instagram: {
    id: 'instagram',
    modalTitle: '인스타그램',
    modalDesc: '공식 인스타그램 계정에서 최신 프로젝트를 확인하세요.',
    type: 'url' as LinkType,
    href: undefined,
    showInSNS: true,
  },
  email: {
    id: 'email',
    modalTitle: '이메일 문의',
    modalDesc: '이메일로 프로젝트 개요와 연락처를 남겨주시면 2영업일 내 답변 드립니다.',
    type: 'mailto' as LinkType,
    href: undefined,
    showInSNS: false,
  },
} satisfies Record<string, LinkConfig>;

export type LinkId = keyof typeof SITE_LINKS;
