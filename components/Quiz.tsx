// fix: Create the Quiz component
import React, { useState, useMemo, useEffect } from 'react';
import { type QuizQuestion } from '../types';
import PronunciationButton from './PronunciationButton';

interface QuizProps {
  questions: QuizQuestion[];
}

const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [questions]);

  const handleAnswerChange = (questionId: number, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const score = useMemo(() => {
    if (!submitted) return 0;
    return questions.reduce((total, q) => {
      return total + (answers[q.id] === q.correctAnswer ? 1 : 0);
    }, 0);
  }, [answers, questions, submitted]);

  return (
    <div className="space-y-8">
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          {questions.map((q, index) => (
            <div key={q.id} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50">
               <div className="font-semibold mb-3 text-lg text-slate-800 flex items-center justify-between">
                <span>Question {index + 1}: {q.question}</span>
                {q.arabicLabel && <PronunciationButton textToSpeak={q.arabicLabel} />}
              </div>
              <div className="space-y-2">
                {q.options.map(option => (
                  <label key={option} className="flex items-center p-3 rounded-md bg-white hover:bg-slate-100 cursor-pointer transition-colors border border-slate-200 has-[:checked]:bg-blue-50 has-[:checked]:border-blue-400">
                    <input
                      type="radio"
                      name={`question-${q.id}`}
                      value={option}
                      checked={answers[q.id] === option}
                      onChange={() => handleAnswerChange(q.id, option)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300"
                    />
                    <span className="ml-3 text-slate-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
            disabled={Object.keys(answers).length !== questions.length}
          >
            Vérifier mes réponses
          </button>
        </form>
      ) : (
        <div className="p-6 rounded-lg bg-blue-50 border-2 border-blue-200 text-center">
            <h4 className="text-2xl font-bold text-blue-800">Résultats du Quiz</h4>
            <p className="text-xl mt-2 text-slate-700">
                Votre score : <span className="font-bold text-blue-700">{score}</span> / <span className="font-bold">{questions.length}</span>
            </p>
            <div className="mt-6 space-y-4 text-left">
                {questions.map((q, index) => {
                    const userAnswer = answers[q.id];
                    const isCorrect = userAnswer === q.correctAnswer;
                    return (
                        <div key={q.id} className={`p-4 rounded-md ${isCorrect ? 'bg-green-100 border-green-300' : 'bg-red-100 border-red-300'} border`}>
                            <p className="font-semibold">{index + 1}. {q.question}</p>
                            <p className={`mt-1 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                                {isCorrect ? `✓ Correct. Votre réponse : ${userAnswer}` : `✗ Incorrect. Votre réponse : ${userAnswer}`}.
                                {!isCorrect && <span className="block mt-1">La bonne réponse était : <strong>{q.correctAnswer}</strong></span>}
                            </p>
                        </div>
                    );
                })}
            </div>
          <button
            onClick={handleReset}
            className="mt-8 bg-slate-700 text-white font-bold py-2 px-6 rounded-lg hover:bg-slate-800 transition-colors"
          >
            Réessayer le Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
