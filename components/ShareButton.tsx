
import React, { useState } from 'react';

interface ShareButtonProps {
    lessonId: number;
}

const ShareButton: React.FC<ShareButtonProps> = ({ lessonId }) => {
    const [isCopied, setIsCopied] = useState(false);

    const handleShare = async () => {
        const url = `${window.location.origin}${window.location.pathname}#lesson-${lessonId}`;
        try {
            await navigator.clipboard.writeText(url);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2500);
        } catch (err) {
            console.error('Failed to copy: ', err);
            alert("Impossible de copier le lien.");
        }
    };

    return (
        <div className="relative flex items-center">
            <button
                onClick={handleShare}
                className="inline-flex items-center justify-center p-2 rounded-md border border-slate-300 shadow-sm bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                aria-label="Partager la leçon"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
            </button>
            {isCopied && (
                <span className="absolute left-full ml-3 px-2 py-1 bg-slate-800 text-white text-xs rounded-md shadow-lg transition-opacity duration-300">
                    Lien copié !
                </span>
            )}
        </div>
    );
};

export default ShareButton;