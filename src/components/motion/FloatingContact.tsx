import { useState, useEffect } from 'react';
import { MessageCircle, Phone, Mail, X } from 'lucide-react';
import { type LinkId } from '../../data/links';
import { useDemoModal } from '../../hooks/useDemoModal';
import DemoModal from '../ui/DemoModal';

const ACTIONS = [
  { id: 'kakao' as LinkId, icon: <MessageCircle size={18} strokeWidth={1.75} />, label: '카카오톡 상담' },
  { id: 'tel'   as LinkId, icon: <Phone         size={18} strokeWidth={1.75} />, label: '전화 상담'     },
  { id: 'email' as LinkId, icon: <Mail          size={18} strokeWidth={1.75} />, label: '이메일 문의'   },
];

export default function FloatingContact({ hidden = false }: { hidden?: boolean }) {
  const [open,    setOpen]    = useState(false);
  const [visible, setVisible] = useState(false);

  const { activeLink, handleLinkClick, closeModal } = useDemoModal();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible || hidden) return null;

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[200] flex flex-col items-end gap-2.5">

        {/* 서브 버튼 */}
        {open && ACTIONS.map(({ id, icon, label }, i) => (
          <button
            key={id}
            type="button"
            onClick={() => { handleLinkClick(id); setOpen(false); }}
            className="float-in flex items-center gap-2.5 bg-surface border border-black/8 pl-4 pr-3 h-10 rounded-full text-sm text-primary font-display font-medium hover:text-secondary hover:bg-background transition-colors duration-300 shadow-sm"
            style={{ animationDelay: `${(ACTIONS.length - 1 - i) * 60}ms` }}
            aria-label={label}
          >
            <span className="text-xs tracking-wide">{label}</span>
            <span className="text-secondary">{icon}</span>
          </button>
        ))}

        {/* 메인 버튼 */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-12 h-12 rounded-full bg-primary text-surface flex items-center justify-center hover:bg-secondary hover:text-surface/80 transition-colors duration-300 shadow-md"
          aria-label={open ? '상담 메뉴 닫기' : '상담 문의'}
          aria-expanded={open}
        >
          {open
            ? <X           size={18} strokeWidth={1.75} />
            : <MessageCircle size={18} strokeWidth={1.75} />
          }
        </button>
      </div>

      {activeLink && (
        <DemoModal
          link={activeLink}
          onClose={closeModal}
        />
      )}
    </>
  );
}

