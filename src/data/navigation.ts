import type { NavItem, SectionDef } from '../types';

export const SECTIONS: SectionDef[] = [
  { id: 'hero',     visible: true },
  { id: 'about',    visible: true, nav: { href: '#about',    label: '스튜디오 소개', en: 'About'    } },
  { id: 'projects', visible: true, nav: { href: '#projects', label: '프로젝트',     en: 'Projects' } },
  { id: 'services', visible: true, nav: { href: '#services', label: '서비스',       en: 'Services' } },
  { id: 'contact',  visible: true, nav: { href: '#contact',  label: '상담 문의',   en: 'Contact'  } },
];

export const NAV_LINKS: NavItem[] = SECTIONS
  .filter(s => s.visible && s.nav != null)
  .map(s => s.nav!);
