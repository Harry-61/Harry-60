
import React, { useState, useCallback, useEffect } from 'react';
import LessonContent from './components/LessonContent';
import TableOfContentsDropdown from './components/TableOfContentsDropdown';
import ShareButton from './components/ShareButton';
import { LESSONS } from './constants';
import { type Lesson } from './types';

const App: React.FC = () => {
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);

  useEffect(() => {
    // Read lesson index from URL hash on initial load
    const hash = window.location.hash;
    if (hash.startsWith('#lesson-')) {
      const lessonNum = parseInt(hash.replace('#lesson-', ''), 10);
      if (!isNaN(lessonNum) && lessonNum > 0 && lessonNum <= LESSONS.length) {
        setCurrentLessonIndex(lessonNum - 1);
      }
    }
  }, []);

  useEffect(() => {
    // Update URL hash when lesson changes
    const newHash = `#lesson-${currentLessonIndex + 1}`;
    if (window.location.hash !== newHash) {
      // Using pushState to avoid page jump and keep history clean
      window.history.pushState(null, '', newHash);
    }
  }, [currentLessonIndex]);

  const handlePrevious = useCallback(() => {
    setCurrentLessonIndex(prevIndex => Math.max(0, prevIndex - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentLessonIndex(prevIndex => Math.min(LESSONS.length - 1, prevIndex + 1));
  }, []);
  
  const handleSelectLesson = useCallback((index: number) => {
    setCurrentLessonIndex(index);
  }, []);

  const selectedLesson = LESSONS[currentLessonIndex] as Lesson;
  const isFirstPage = currentLessonIndex === 0;
  const isLastPage = currentLessonIndex === LESSONS.length - 1;

  return (
    <div className="bg-slate-100 min-h-screen text-slate-800 flex flex-col">
      <div className="container mx-auto px-4 py-8 flex-grow">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            Livre de Grammaire Arabe pour Débutants
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            Les leçons essentielles pour bien commencer.
          </p>
          <div className="flex justify-center items-center gap-4 mt-6">
            <TableOfContentsDropdown 
              lessons={LESSONS} 
              onSelectLesson={handleSelectLesson} 
              currentLessonIndex={currentLessonIndex}
            />
            <ShareButton lessonId={currentLessonIndex + 1} />
          </div>
        </header>

        <main className="flex flex-col items-center">
          <div className="w-full max-w-4xl">
            {/* The key is important to reset the Quiz state when the lesson changes */}
            <LessonContent lesson={selectedLesson} key={selectedLesson.id} />
          </div>

          <nav className="flex justify-between items-center w-full max-w-4xl mt-6" aria-label="Pagination">
            <button
              onClick={handlePrevious}
              disabled={isFirstPage}
              className="flex items-center justify-center px-4 h-10 text-base font-medium text-white bg-slate-700 rounded-lg hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-3.5 h-3.5 mr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5H1m0 0l4 4M1 5l4-4"/>
              </svg>
              Page Précédente
            </button>
            <span className="text-sm font-normal text-slate-500">
              Page <span className="font-semibold text-slate-900">{currentLessonIndex + 1}</span> sur <span className="font-semibold text-slate-900">{LESSONS.length}</span>
            </span>
            <button
              onClick={handleNext}
              disabled={isLastPage}
              className="flex items-center justify-center px-4 h-10 text-base font-medium text-white bg-slate-700 rounded-lg hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              Page Suivante
              <svg className="w-3.5 h-3.5 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9"/>
              </svg>
            </button>
          </nav>
        </main>
      </div>
       <footer className="text-center py-6 mt-8 border-t border-slate-300">
          <p className="text-slate-500">Créé avec passion pour l'apprentissage des langues.</p>
        </footer>
    </div>
  );
};

export default App;