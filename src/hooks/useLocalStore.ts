import { useCallback, useEffect, useState } from 'react';

export interface WardNoteEntry {
  slug: string;
  content: string;
  updatedAt: string;
}

export interface BackupPayload {
  version: 1;
  exportedAt: string;
  bookmarks: string[];
  notes: Record<string, WardNoteEntry>;
}

const STORAGE_KEYS = {
  bookmarks: 'medguide:bookmarks:v1',
  recents: 'medguide:recents:v1',
  notes: 'medguide:notes:v1',
  theme: 'medguide:theme:v1',
  fontScale: 'medguide:font-scale:v1',
} as const;

export const FONT_SCALE_STEPS = [0.92, 1, 1.08, 1.18] as const;

export function useFontScale() {
  const [scaleIndex, setScaleIndex] = useState<number>(() => {
    const raw = localStorage.getItem(STORAGE_KEYS.fontScale);
    const parsed = raw !== null ? Number.parseInt(raw, 10) : 1;
    if (Number.isNaN(parsed) || parsed < 0 || parsed >= FONT_SCALE_STEPS.length) {
      return 1;
    }
    return parsed;
  });

  useEffect(() => {
    const scale = FONT_SCALE_STEPS[scaleIndex] ?? 1;
    document.documentElement.style.setProperty('--reading-scale', String(scale));
    localStorage.setItem(STORAGE_KEYS.fontScale, String(scaleIndex));
  }, [scaleIndex]);

  const decrease = useCallback(() => {
    setScaleIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const increase = useCallback(() => {
    setScaleIndex((prev) => Math.min(FONT_SCALE_STEPS.length - 1, prev + 1));
  }, []);

  const reset = useCallback(() => {
    setScaleIndex(1);
  }, []);

  return {
    scaleIndex,
    canDecrease: scaleIndex > 0,
    canIncrease: scaleIndex < FONT_SCALE_STEPS.length - 1,
    decrease,
    increase,
    reset,
  };
}

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useTheme() {
  const [dark, setDark] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem(STORAGE_KEYS.theme, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(STORAGE_KEYS.theme, 'light');
    }
  }, [dark]);

  const toggle = useCallback(() => setDark((prev) => !prev), []);
  return { dark, toggle };
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    safeReadJson<string[]>(STORAGE_KEYS.bookmarks, []),
  );

  const persist = useCallback((next: string[]) => {
    setBookmarks(next);
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(next));
  }, []);

  const toggleBookmark = useCallback(
    (slug: string) => {
      setBookmarks((prev) => {
        const exists = prev.includes(slug);
        const next = exists ? prev.filter((s) => s !== slug) : [slug, ...prev];
        localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(next));
        return next;
      });
    },
    [],
  );

  const isBookmarked = useCallback((slug: string) => bookmarks.includes(slug), [bookmarks]);

  return { bookmarks, toggleBookmark, isBookmarked, setBookmarks: persist };
}

export function useRecentGuidelines() {
  const [recents, setRecents] = useState<string[]>(() =>
    safeReadJson<string[]>(STORAGE_KEYS.recents, []),
  );

  const recordVisit = useCallback((slug: string) => {
    setRecents((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 8);
      localStorage.setItem(STORAGE_KEYS.recents, JSON.stringify(next));
      return next;
    });
  }, []);

  return { recents, recordVisit };
}

export function useWardNotes() {
  const [notes, setNotes] = useState<Record<string, WardNoteEntry>>(() =>
    safeReadJson<Record<string, WardNoteEntry>>(STORAGE_KEYS.notes, {}),
  );

  const saveNote = useCallback((slug: string, content: string) => {
    setNotes((prev) => {
      const next = { ...prev };
      if (!content.trim()) {
        delete next[slug];
      } else {
        next[slug] = {
          slug,
          content,
          updatedAt: new Date().toISOString(),
        };
      }
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(next));
      return next;
    });
  }, []);

  const deleteNote = useCallback((slug: string) => {
    setNotes((prev) => {
      const next = { ...prev };
      delete next[slug];
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(next));
      return next;
    });
  }, []);

  const exportBackup = useCallback((): BackupPayload => {
    const bookmarks = safeReadJson<string[]>(STORAGE_KEYS.bookmarks, []);
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      bookmarks,
      notes,
    };
  }, [notes]);

  const importBackup = useCallback((payload: unknown): { ok: boolean; message: string } => {
    if (!payload || typeof payload !== 'object') {
      return { ok: false, message: 'ไฟล์ JSON ไม่ถูกต้อง' };
    }
    const obj = payload as Partial<BackupPayload>;
    if (obj.version !== 1 || typeof obj.notes !== 'object' || !Array.isArray(obj.bookmarks)) {
      return { ok: false, message: 'โครงสร้างไฟล์สำรองไม่ตรงกับ MedGuide TH v1' };
    }
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(obj.bookmarks));
    localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(obj.notes));
    setNotes(obj.notes as Record<string, WardNoteEntry>);
    return {
      ok: true,
      message: `นำเข้าข้อมูลสำเร็จ (${obj.bookmarks.length} bookmarks, ${Object.keys(obj.notes).length} โน้ต)`,
    };
  }, []);

  return { notes, saveNote, deleteNote, exportBackup, importBackup };
}
