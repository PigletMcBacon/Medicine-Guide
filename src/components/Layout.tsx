import { ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  CalendarClock,
  ClipboardList,
  Home,
  Menu,
  Moon,
  Search,
  Stethoscope,
  StickyNote,
  Sun,
  WifiOff,
  X,
} from 'lucide-react';
import { ParsedGuideline, SPECIALTIES } from '../types/guideline';
import { SpecialtyIcon } from './SpecialtyIcon';

export function Layout({
  children,
  guidelines,
  dark,
  onToggleDark,
  onOpenSearch,
  noteCount,
  canDecreaseFont,
  canIncreaseFont,
  onDecreaseFont,
  onIncreaseFont,
}: {
  children: ReactNode;
  guidelines: ParsedGuideline[];
  dark: boolean;
  onToggleDark: () => void;
  onOpenSearch: () => void;
  noteCount: number;
  canDecreaseFont: boolean;
  canIncreaseFont: boolean;
  onDecreaseFont: () => void;
  onIncreaseFont: () => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const countsBySpecialty = guidelines.reduce<Record<string, number>>((acc, g) => {
    acc[g.meta.specialty] = (acc[g.meta.specialty] ?? 0) + 1;
    return acc;
  }, {});

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 dark:border-slate-800">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              MedGuide TH
            </div>
            <div className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
              Extern & Intern CPG Hub
            </div>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
          aria-label="ปิดเมนู"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="mb-4 space-y-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`
            }
          >
            <Home className="h-4 w-4" />
            หน้าหลัก (Dashboard)
          </NavLink>
          <NavLink
            to="/ward-basics"
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`
            }
          >
            <ClipboardList className="h-4 w-4" />
            Basic Ward Orders
          </NavLink>
          <NavLink
            to="/updates"
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`
            }
          >
            <CalendarClock className="h-4 w-4" />
            Update Tracker
          </NavLink>
          <NavLink
            to="/notes"
            className={({ isActive }) =>
              `flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`
            }
          >
            <span className="flex items-center gap-2.5">
              <StickyNote className="h-4 w-4" />
              Ward Notes & Backup
            </span>
            {noteCount > 0 && (
              <span className="rounded-full bg-indigo-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {noteCount}
              </span>
            )}
          </NavLink>
        </div>

        <div className="mb-2 px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
          {SPECIALTIES.length} สาขาอายุรศาสตร์
        </div>
        <nav className="space-y-0.5">
          {SPECIALTIES.map((spec) => (
            <NavLink
              key={spec.id}
              to={`/specialty/${spec.id}`}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition ${
                  isActive
                    ? 'bg-teal-50 font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                }`
              }
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <SpecialtyIcon name={spec.icon} className="h-4 w-4 shrink-0 opacity-80" />
                <span className="truncate">{spec.shortName}</span>
              </span>
              <span className="ml-2 rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                {countsBySpecialty[spec.id] ?? 0}
              </span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-slate-200 px-4 py-3 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
        เพื่อประกอบการทบทวนและตัดสินใจทางคลินิก — ตรวจสอบขนาดยาก่อนสั่งใช้จริงเสมอ
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-900">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="h-full w-72 bg-white shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col overflow-x-clip pb-20 lg:pb-0">
        <header className="sticky top-0 z-30 flex h-[57px] w-full min-w-0 items-center justify-between gap-1.5 border-b border-slate-200/90 bg-white/95 px-2.5 backdrop-blur-md sm:gap-3 sm:px-4 lg:px-6 dark:border-slate-800/90 dark:bg-slate-900/95">
          <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="เปิดเมนูหมวดหมู่"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link to="/" className="flex shrink-0 items-center gap-1.5 lg:hidden">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-white sm:h-8 sm:w-8">
                <Stethoscope className="h-4 w-4" />
              </div>
              <span className="whitespace-nowrap text-[13px] font-bold text-slate-900 sm:text-sm dark:text-white">
                MedGuide TH
              </span>
            </Link>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex min-w-[78px] flex-1 max-w-md items-center justify-between gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-left text-xs text-slate-500 transition hover:border-teal-500/60 hover:bg-white sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <span className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2">
              <Search className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
              <span className="truncate sm:hidden">ค้นหา...</span>
              <span className="hidden truncate sm:inline">ค้นหาโรค, ยา, Lab (ไทย/EN)...</span>
            </span>
            <kbd className="hidden shrink-0 rounded-md border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 sm:inline dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            {isOffline && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-[11px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                <WifiOff className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Offline</span>
              </span>
            )}
            <div
              className="inline-flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800"
              role="group"
              aria-label="ปรับขนาดตัวอักษร"
            >
              <button
                type="button"
                onClick={onDecreaseFont}
                disabled={!canDecreaseFont}
                className="px-2 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-teal-400"
                aria-label="ลดขนาดตัวอักษร"
                title="ลดขนาดตัวอักษร"
              >
                ก-
              </button>
              <span className="h-4 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
              <button
                type="button"
                onClick={onIncreaseFont}
                disabled={!canIncreaseFont}
                className="px-2 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-teal-400"
                aria-label="เพิ่มขนาดตัวอักษร"
                title="เพิ่มขนาดตัวอักษร"
              >
                ก+
              </button>
            </div>
            <button
              type="button"
              onClick={onToggleDark}
              className="shrink-0 rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-teal-500/60 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-teal-400"
              aria-label="สลับโหมดมืด/สว่าง"
              title={dark ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด (เวรดึก)'}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full min-w-0 max-w-5xl flex-1 px-2.5 py-4 sm:px-4 sm:py-6 lg:px-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="fixed right-0 bottom-0 left-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white/95 px-1 py-1.5 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-slate-900/95">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-medium ${
              isActive ? 'text-teal-700 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'
            }`
          }
        >
          <Home className="h-5 w-5" />
          หน้าหลัก
        </NavLink>
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-medium text-slate-500 dark:text-slate-400"
        >
          <Search className="h-5 w-5" />
          ค้นหา
        </button>
        <NavLink
          to="/ward-basics"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-medium ${
              isActive ? 'text-teal-700 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'
            }`
          }
        >
          <ClipboardList className="h-5 w-5" />
          Ward
        </NavLink>
        <NavLink
          to="/updates"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-medium ${
              isActive ? 'text-teal-700 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'
            }`
          }
        >
          <CalendarClock className="h-5 w-5" />
          อัปเดต
        </NavLink>
        <NavLink
          to="/notes"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-medium ${
              isActive ? 'text-teal-700 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'
            }`
          }
        >
          <StickyNote className="h-5 w-5" />
          โน้ต
        </NavLink>
      </nav>
    </div>
  );
}
