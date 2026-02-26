import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Award, Zap } from 'lucide-react';

const GameMode = ({ questions, onComplete }) => {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [score, setScore] = useState(0);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);

    const defaultQuestions = [
        {
            question: "What is the core concept behind 'Atomic Habits'?",
            options: ["Making huge, sweeping changes at once", "Relying purely on willpower", "Making tiny, incremental 1% improvements everyday", "Setting massive, unrealistic goals"],
            correctAnswer: "Making tiny, incremental 1% improvements everyday",
            explanation: "James Clear argues that habits are the compound interest of self-improvement. By improving just 1% each day, you end up 37 times better by the end of the year."
        },
        {
            question: "Which of the following is NOT one of the Four Laws of Behavior Change?",
            options: ["Make it obvious", "Make it attractive", "Make it difficult", "Make it satisfying"],
            correctAnswer: "Make it difficult",
            explanation: "The Third Law of Behavior Change is actually 'Make it easy'. You want to reduce the friction associated with good habits."
        },
        {
            question: "According to the book, what is more important than setting goals?",
            options: ["Finding a mentor", "Building systems", "Tracking habits", "Reading books"],
            correctAnswer: "Building systems",
            explanation: "'You do not rise to the level of your goals. You fall to the level of your systems.' Goals are about the results you want; systems are about the processes that lead to those results."
        }
    ];

    const activeQuestions = questions && questions.length > 0 ? questions : defaultQuestions;
    const question = activeQuestions[currentIdx];
    const progress = ((currentIdx) / activeQuestions.length) * 100;

    const handleAnswer = (option) => {
        setSelectedOption(option);
        const correct = option === question.correctAnswer;
        setIsCorrect(correct);
        setShowFeedback(true);

        if (correct) {
            setScore(s => s + 100);
        }

        setTimeout(() => {
            setShowFeedback(false);
            setSelectedOption(null);
            if (currentIdx < activeQuestions.length - 1) {
                setCurrentIdx(c => c + 1);
            } else {
                if (onComplete) onComplete(score + (correct ? 100 : 0));
            }
        }, 2000);
    };

    return (
        <div className="max-w-4xl mx-auto py-8">
            {/* Game Header */}
            <div className="flex items-center justify-between mb-8 bg-white dark:bg-dark-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500 rounded-full flex items-center justify-center">
                        <Award size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Score</p>
                        <p className="text-2xl font-black text-gray-800 dark:text-white">{score} <span className="text-sm text-yellow-500">XP</span></p>
                    </div>
                </div>

                <div className="flex-1 max-w-md mx-8 hidden sm:block">
                    <div className="flex justify-between text-sm font-bold text-gray-500 mb-2">
                        <span>Level Progress</span>
                        <span>{currentIdx + 1} / {activeQuestions.length}</span>
                    </div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-primary-400 to-primary-600"
                            initial={{ width: `${progress}%` }}
                            animate={{ width: `${((currentIdx) / questions.length) * 100}%` }}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-2 text-primary-500 font-bold">
                    <Zap className="fill-current" />
                    <span>x2 Combo</span>
                </div>
            </div>

            {/* Question Card */}
            <div className="relative overflow-hidden rounded-3xl">
                <motion.div
                    key={currentIdx}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    className="bg-white dark:bg-dark-800 p-8 md:p-12 shadow-xl border-4 border-primary-50 dark:border-dark-700"
                >
                    <h2 className="text-3xl md:text-4xl font-black text-center text-gray-800 dark:text-white mb-10 leading-tight">
                        {question.question}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {question.options.map((option, idx) => (
                            <button
                                key={idx}
                                disabled={showFeedback}
                                onClick={() => handleAnswer(option)}
                                className={`
                  relative p-6 rounded-2xl text-left font-bold text-lg md:text-xl transition-all duration-300 transform
                  ${showFeedback && option === question.correctAnswer
                                        ? 'bg-green-500 text-white scale-105 shadow-lg shadow-green-500/30'
                                        : showFeedback && option === selectedOption && option !== question.correctAnswer
                                            ? 'bg-red-500 text-white scale-95 opacity-50'
                                            : 'bg-gray-50 dark:bg-dark-700 text-gray-700 dark:text-gray-200 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:border-primary-500 hover:-translate-y-1 hover:shadow-xl border-2 border-transparent'
                                    }
                  ${showFeedback && option !== question.correctAnswer && option !== selectedOption ? 'opacity-50' : ''}
                `}
                            >
                                <div className="flex items-center gap-4">
                                    <span className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center text-sm">
                                        {['A', 'B', 'C', 'D'][idx]}
                                    </span>
                                    {option}
                                </div>
                            </button>
                        ))}
                    </div>

                    <AnimatePresence>
                        {showFeedback && (
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className={`absolute inset-0 flex flex-col items-center justify-center z-10 backdrop-blur-sm bg-white/90 dark:bg-dark-900/90 ${isCorrect ? 'text-green-500' : 'text-red-500'}`}
                            >
                                <motion.div animate={{ rotate: isCorrect ? [0, 15, -15, 0] : 0 }} className="mb-4">
                                    {isCorrect ? <Check size={120} /> : <X size={120} />}
                                </motion.div>
                                <h2 className="text-5xl font-black mb-2 uppercase tracking-widest">{isCorrect ? 'Awesome!' : 'Oops!'}</h2>
                                <p className="text-xl font-bold text-gray-600 dark:text-gray-300 max-w-md text-center">
                                    {question.explanation}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default GameMode;
