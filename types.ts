// fix: Define interfaces for QuizQuestion and Lesson
import React from 'react';

export interface QuizQuestion {
  id: number;
  question: string;
  arabicLabel?: string;
  options: string[];
  correctAnswer: string;
}

export interface Lesson {
  id: number;
  title: string;
  content: React.ReactNode;
  quiz?: QuizQuestion[];
}
