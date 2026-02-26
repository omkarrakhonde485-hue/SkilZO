import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, AlertTriangle } from 'lucide-react';

const QuizMode = ({ questions, onComplete }) => {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(questions?.length ? questions.length * 60 : 3 * 60); // 1 min per question
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        if (timeLeft > 0 && !submitted) {
            const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
            return () => clearInterval(timer);
        } else if (timeLeft === 0 && !submitted) {
            handleSubmit();
        }
    }, [timeLeft, submitted]);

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

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const handleSelect = (option) => {
        if (submitted) return;
        setAnswers({ ...answers, [currentIdx]: option });
    };

    const handleSubmit = () => {
        setSubmitted(true);
    };

    const question = activeQuestions[currentIdx];

    return (
        <div className="max-w-3xl mx-auto py-8 font-sans">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200 dark:border-gray-700">
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">Assessment test</h2>
                    <p className="text-gray-500">Question {currentIdx + 1} of {activeQuestions.length}</p>
                </div>
                <div className={`flex items-center gap-2 text-xl font-mono px-4 py-2 rounded-lg ${timeLeft < 60 ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-gray-100 dark:bg-dark-700 text-gray-800 dark:text-gray-200'}`}>
                    <Clock size={20} />
                    {formatTime(timeLeft)}
                </div>
            </div>

            <div className="mb-10">
                <h3 className="text-xl leading-relaxed text-gray-800 dark:text-gray-100 mb-6">
                    {question.question}
                </h3>

                <div className="space-y-3">
                    {question.options.map((option, idx) => {
                        const isSelected = answers[currentIdx] === option;
                        const isCorrect = option === question.correctAnswer;

                        let itemClass = "w-full text-left p-4 rounded-lg border flex items-center gap-4 transition-colors font-medium ";

                        if (!submitted) {
                            itemClass += isSelected
                                ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300"
                                : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300";
                        } else {
                            if (isCorrect) {
                                itemClass += "border-green-500 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300";
                            } else if (isSelected && !isCorrect) {
                                itemClass += "border-red-500 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300";
                            } else {
                                itemClass += "border-gray-200 dark:border-gray-700 text-gray-500 opacity-50";
                            }
                        }

                        return (
                            <button
                                key={idx}
                                onClick={() => handleSelect(option)}
                                className={itemClass}
                            >
                                <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${isSelected || (submitted && isCorrect) ? 'border-transparent' : 'border-gray-300 dark:border-gray-600'}`}>
                                    {submitted && isCorrect && <CheckCircle className="text-green-500" size={20} />}
                                    {submitted && isSelected && !isCorrect && <AlertTriangle className="text-red-500" size={20} />}
                                    {!submitted && isSelected && <div className="w-3 h-3 bg-primary-500 rounded-full" />}
                                </div>
                                <span>{option}</span>
                            </button>
                        );
                    })}
                </div>

                {submitted && (
                    <div className="mt-6 p-4 bg-gray-50 dark:bg-dark-800 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300">
                        <span className="font-semibold block mb-1 text-gray-900 dark:text-gray-100">Explanation:</span>
                        <p className="text-sm leading-relaxed">{question.explanation}</p>
                    </div>
                )}
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                    onClick={() => setCurrentIdx(c => Math.max(0, c - 1))}
                    disabled={currentIdx === 0}
                    className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-dark-700 font-medium"
                >
                    Previous
                </button>

                {!submitted ? (
                    currentIdx === activeQuestions.length - 1 ? (
                        <button
                            onClick={handleSubmit}
                            className="px-8 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium shadow-md transition-colors"
                        >
                            Submit Test
                        </button>
                    ) : (
                        <button
                            onClick={() => setCurrentIdx(c => Math.min(activeQuestions.length - 1, c + 1))}
                            className="px-8 py-2 bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-300 font-medium transition-colors"
                        >
                            Next
                        </button>
                    )
                ) : (
                    <button
                        onClick={() => {
                            let s = 0;
                            activeQuestions.forEach((q, i) => { if (answers[i] === q.correctAnswer) s += 100; });
                            if (onComplete) onComplete(s);
                        }}
                        className="px-8 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium shadow-md transition-colors"
                    >
                        Finish Review
                    </button>
                )}
            </div>
        </div>
    );
};

export default QuizMode;
