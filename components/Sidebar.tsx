import React from 'react';
import { type Lesson } from '../types';

interface SidebarProps {
  lessons: Lesson[];
  selectedLessonId: number;
  onSelectLesson: (id: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ lessons, selectedLessonId, onSelectLesson }) => {
  return (
    <aside className="bg-white p-6 rounded-lg shadow-md sticky top-8">
      <h2 className="text-xl font-bold mb-4 flex items-center text-slate-800">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v11.494m0 0a7.5 7.5 0 100-11.494 7.5 7.5 0 000 11.494z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        Table des Matières
      </h2>
      <nav className="overflow-y-auto max-h-[70vh] pr-2">
        <ul>
          {lessons.map(lesson => (
            <li key={lesson.id} className="mb-1">
              <button
                onClick={() => onSelectLesson(lesson.id)}
                className={`w-full text-left px-4 py-2 rounded-md transition-colors duration-200 ${
                  selectedLessonId === lesson.id
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                {lesson.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
