
// fix: Provide lesson data for the application
import React from 'react';
import { type Lesson } from './types';
import PronunciationButton from './components/PronunciationButton';

const ArabicText: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-xl" dir="rtl">{children}</span>
);

const AlphabetLetter: React.FC<{ letter: string, name: string, pronunciation: string }> = ({ letter, name, pronunciation }) => (
    <div className="flex flex-col items-center justify-center p-3 bg-slate-100 rounded-lg shadow-sm h-full">
        <span className="text-4xl font-arabic">{letter}</span>
        <div className="mt-1 text-center">
            <span className="text-sm text-slate-800">{name}</span>
            <PronunciationButton textToSpeak={pronunciation} />
        </div>
    </div>
);

export const LESSONS: Lesson[] = [
  {
    id: 1,
    title: "Introduction à l'Alphabet Arabe",
    content: (
      <div>
        <p>L'alphabet arabe est la première étape pour apprendre la langue. Il se compose de 28 lettres et s'écrit de droite à gauche.</p>
        <p className="mt-4">Contrairement à l'alphabet latin, les lettres arabes changent de forme en fonction de leur position dans un mot. Cliquez sur l'icône du haut-parleur pour entendre le nom de chaque lettre.</p>
        <h4 className="font-bold mt-6 mb-3 text-xl">Les 28 lettres de l'alphabet :</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
            <AlphabetLetter letter="ا" name="Alif" pronunciation="ألف" />
            <AlphabetLetter letter="ب" name="Bā’" pronunciation="باء" />
            <AlphabetLetter letter="ت" name="Tā’" pronunciation="تاء" />
            <AlphabetLetter letter="ث" name="Thā’" pronunciation="ثاء" />
            <AlphabetLetter letter="ج" name="Jīm" pronunciation="جيم" />
            <AlphabetLetter letter="ح" name="Ḥā’" pronunciation="حاء" />
            <AlphabetLetter letter="خ" name="Khā’" pronunciation="خاء" />
            <AlphabetLetter letter="د" name="Dāl" pronunciation="دال" />
            <AlphabetLetter letter="ذ" name="Dhāl" pronunciation="ذال" />
            <AlphabetLetter letter="ر" name="Rā’" pronunciation="راء" />
            <AlphabetLetter letter="ز" name="Zāy" pronunciation="زاي" />
            <AlphabetLetter letter="س" name="Sīn" pronunciation="سين" />
            <AlphabetLetter letter="ش" name="Shīn" pronunciation="شين" />
            <AlphabetLetter letter="ص" name="Ṣād" pronunciation="صاد" />
            <AlphabetLetter letter="ض" name="Ḍād" pronunciation="ضاد" />
            <AlphabetLetter letter="ط" name="Ṭā’" pronunciation="طاء" />
            <AlphabetLetter letter="ظ" name="Ẓā’" pronunciation="ظاء" />
            <AlphabetLetter letter="ع" name="‘Ayn" pronunciation="عين" />
            <AlphabetLetter letter="غ" name="Ghayn" pronunciation="غين" />
            <AlphabetLetter letter="ف" name="Fā’" pronunciation="فاء" />
            <AlphabetLetter letter="ق" name="Qāf" pronunciation="قاف" />
            <AlphabetLetter letter="ك" name="Kāf" pronunciation="كاف" />
            <AlphabetLetter letter="ل" name="Lām" pronunciation="لام" />
            <AlphabetLetter letter="م" name="Mīm" pronunciation="ميم" />
            <AlphabetLetter letter="ن" name="Nūn" pronunciation="نون" />
            <AlphabetLetter letter="ه" name="Hā’" pronunciation="هاء" />
            <AlphabetLetter letter="و" name="Wāw" pronunciation="واو" />
            <AlphabetLetter letter="ي" name="Yā’" pronunciation="ياء" />
        </div>
      </div>
    ),
    quiz: [
      {
        id: 101,
        question: "Combien de lettres y a-t-il dans l'alphabet arabe ?",
        options: ['26', '28', '30', '24'],
        correctAnswer: '28',
      },
      {
        id: 102,
        question: "Dans quel sens s'écrit l'arabe ?",
        options: ['De gauche à droite', 'De haut en bas', 'De droite à gauche', 'En diagonale'],
        correctAnswer: 'De droite à gauche',
      },
      {
        id: 103,
        question: "Quelle lettre est 'Jīm' ?",
        arabicLabel: 'جيم',
        options: ['ح', 'خ', 'ج', 'ث'],
        correctAnswer: 'ج',
      },
    ],
  },
  {
    id: 2,
    title: 'Les Pronoms Personnels',
    content: (
       <div>
        <p>Les pronoms personnels sont essentiels pour construire des phrases. En arabe, ils varient selon le genre (masculin/féminin) et le nombre (singulier, duel, pluriel).</p>
        <h4 className="font-bold mt-6 mb-3 text-xl">Pronoms au Singulier :</h4>
        <ul className="list-disc pl-5 space-y-3">
          <li>
            <strong>Je :</strong> Ana (<ArabicText>أنا</ArabicText>) <PronunciationButton textToSpeak="أنا" />
          </li>
          <li>
            <strong>Tu (masculin) :</strong> Anta (<ArabicText>أنتَ</ArabicText>) <PronunciationButton textToSpeak="أنت" />
          </li>
          <li>
            <strong>Tu (féminin) :</strong> Anti (<ArabicText>أنتِ</ArabicText>) <PronunciationButton textToSpeak="أنتِ" />
          </li>
           <li>
            <strong>Il :</strong> Huwa (<ArabicText>هو</ArabicText>) <PronunciationButton textToSpeak="هو" />
          </li>
           <li>
            <strong>Elle :</strong> Hiya (<ArabicText>هي</ArabicText>) <PronunciationButton textToSpeak="هي" />
          </li>
        </ul>
      </div>
    ),
     quiz: [
      {
        id: 201,
        question: "Comment dit-on 'Je' en arabe ?",
        arabicLabel: 'أنا',
        options: ['أنتَ (Anta)', 'أنتِ (Anti)', 'أنا (Ana)', 'هو (Huwa)'],
        correctAnswer: 'أنا (Ana)',
      },
      {
        id: 202,
        question: "Quel pronom utiliseriez-vous pour vous adresser à une amie (féminin) ?",
        arabicLabel: 'أنتِ',
        options: ['أنتَ (Anta)', 'أنتِ (Anti)', 'هي (Hiya)'],
        correctAnswer: 'أنتِ (Anti)',
      },
    ],
  },
];
