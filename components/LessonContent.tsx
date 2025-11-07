import React from 'react';
import { type Lesson } from '../types';
import Quiz from './Quiz';

interface LessonContentProps {
  lesson: Lesson;
}

const LessonContent: React.FC<LessonContentProps> = ({ lesson }) => {
  return (
    <article className="bg-white p-8 rounded-lg shadow-md min-h-[60vh]">
      <h2 className="text-3xl font-bold mb-6 pb-4 border-b border-slate-200 text-slate-900">
        {lesson.title}
      </h2>
      <div className="prose max-w-none text-slate-700 leading-relaxed">
        {lesson.content}
      </div>

      {lesson.quiz && lesson.quiz.length > 0 && (
        <div className="mt-12 pt-8 border-t-2 border-slate-200 border-dashed">
          <h3 className="text-2xl font-bold mb-6 text-slate-800 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Exercices Interactifs
          </h3>
          <Quiz questions={lesson.quiz} key={lesson.id} />
        </div>
      )}
    </article>
  );
};

export default LessonContent;
