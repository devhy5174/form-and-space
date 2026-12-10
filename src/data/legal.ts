/**
 * legal.ts — 법적 고지 콘텐츠
 *
 * 실제 운영 홈페이지 제작 시 body 텍스트만 교체하면 됩니다.
 * enabled: false 로 설정하면 Footer에 링크와 모달이 노출되지 않습니다.
 */

export interface LegalDoc {
  /** Footer 노출 여부 */
  enabled: boolean;
  /** 모달 헤더 및 Footer 링크에 표시되는 제목 */
  title: string;
  /** 모달 본문 텍스트 (\n으로 줄바꿈 가능) */
  body: string;
}

export const LEGAL_DOCS = {
  privacy: {
    enabled: true,
    title: '개인정보처리방침',
    body: '실제 홈페이지 제작 시 상담 신청, 회원가입, 예약 등 개인정보를 처리하는 기능과 운영 환경에 따라 개인정보처리방침을 작성하고 적용합니다.',
  },
  terms: {
    enabled: true,
    title: '이용약관',
    body: '실제 홈페이지 제작 시 회원가입, 온라인 예약, 상품 판매, 유료 서비스 등 제공되는 서비스의 특성과 관련 법적 요건에 따라 이용약관을 적용합니다.',
  },
} satisfies Record<string, LegalDoc>;

export type LegalKey = keyof typeof LEGAL_DOCS;
