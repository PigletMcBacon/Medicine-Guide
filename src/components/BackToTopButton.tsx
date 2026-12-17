import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 380);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed right-3.5 bottom-20 z-30 inline-flex items-center gap-1.5 rounded-full border border-teal-600/30 bg-white/95 px-3.5 py-2 text-xs font-semibold text-teal-800 shadow-lg backdrop-blur-md transition hover:bg-teal-50 lg:right-6 lg:bottom-6 dark:border-teal-500/40 dark:bg-slate-900/95 dark:text-teal-200 dark:hover:bg-slate-800"
      aria-label="กลับขึ้นด้านบน"
      title="กลับขึ้นด้านบน"
    >
      <ArrowUp className="h-3.5 w-3.5" />
      <span>ขึ้นบนสุด</span>
    </button>
  );
}
