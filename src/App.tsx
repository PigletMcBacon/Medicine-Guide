import { useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import guidelines from 'virtual:guidelines';
import { Layout } from './components/Layout';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { SpecialtyPage } from './pages/SpecialtyPage';
import { GuidelinePage } from './pages/GuidelinePage';
import { WardBasicsPage } from './pages/WardBasicsPage';
import { UpdateTrackerPage } from './pages/UpdateTrackerPage';
import { NotesPage } from './pages/NotesPage';
import {
  useBookmarks,
  useFontScale,
  useRecentGuidelines,
  useTheme,
  useWardNotes,
} from './hooks/useLocalStore';

export default function App() {
  const { dark, toggle } = useTheme();
  const { canDecrease, canIncrease, decrease, increase } = useFontScale();
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();
  const { recents, recordVisit } = useRecentGuidelines();
  const { notes, saveNote, deleteNote, exportBackup, importBackup } = useWardNotes();
  const [searchOpen, setSearchOpen] = useState(false);

  // Global keyboard shortcuts: Ctrl+K / Cmd+K or "/"
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        !searchOpen &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  return (
    <HashRouter>
      <Layout
        guidelines={guidelines}
        dark={dark}
        onToggleDark={toggle}
        onOpenSearch={() => setSearchOpen(true)}
        noteCount={Object.keys(notes).length}
        canDecreaseFont={canDecrease}
        canIncreaseFont={canIncrease}
        onDecreaseFont={decrease}
        onIncreaseFont={increase}
      >
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                guidelines={guidelines}
                bookmarks={bookmarks}
                recents={recents}
                notes={notes}
                onToggleBookmark={toggleBookmark}
                onOpenSearch={() => setSearchOpen(true)}
              />
            }
          />
          <Route
            path="/specialty/:specialtyId"
            element={
              <SpecialtyPage
                guidelines={guidelines}
                bookmarks={bookmarks}
                notes={notes}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route
            path="/guideline/:slug"
            element={
              <GuidelinePage
                guidelines={guidelines}
                isBookmarked={isBookmarked}
                onToggleBookmark={toggleBookmark}
                onVisit={recordVisit}
                notes={notes}
                onSaveNote={saveNote}
                onDeleteNote={deleteNote}
              />
            }
          />
          <Route path="/ward-basics" element={<WardBasicsPage />} />
          <Route path="/ward-basics/:moduleId" element={<WardBasicsPage />} />
          <Route path="/calculators" element={<Navigate to="/ward-basics" replace />} />
          <Route path="/updates" element={<UpdateTrackerPage guidelines={guidelines} />} />
          <Route
            path="/notes"
            element={
              <NotesPage
                guidelines={guidelines}
                bookmarks={bookmarks}
                notes={notes}
                onDeleteNote={deleteNote}
                onExportBackup={exportBackup}
                onImportBackup={importBackup}
              />
            }
          />
        </Routes>
      </Layout>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        guidelines={guidelines}
      />
    </HashRouter>
  );
}
