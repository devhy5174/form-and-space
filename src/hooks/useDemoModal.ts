import { useState } from 'react';
import { DEMO_MODE, SITE_LINKS, type LinkConfig, type LinkId } from '../data/links';

export function useDemoModal() {
  const [activeLink, setActiveLink] = useState<LinkConfig | null>(null);

  const handleLinkClick = (id: LinkId) => {
    const link = SITE_LINKS[id];

    if (DEMO_MODE) {
      setActiveLink(link);
      return;
    }

    if (!link.href) return;

    if (link.type === 'tel') {
      window.location.href = `tel:${link.href}`;
    } else if (link.type === 'mailto') {
      window.location.href = `mailto:${link.href}`;
    } else {
      window.open(link.href, '_blank', 'noopener,noreferrer');
    }
  };

  const openModal = (config: LinkConfig) => setActiveLink(config);

  return {
    activeLink,
    handleLinkClick,
    openModal,
    closeModal: () => setActiveLink(null),
  };
}
