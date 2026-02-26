import React, { useState, useEffect } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import PDFUploader from '../components/dashboard/PDFUploader';
import GameMode from '../components/learning/GameMode';
import QuizMode from '../components/learning/QuizMode';
import SettingsView from '../components/dashboard/SettingsView';
import { getAssessment } from '../services/api';

const DashboardPage = () => {
    const [isDark, setIsDark] = useState(true);
    const [currentView, setCurrentView] = useState('home');
    // State for the uploaded PDF
    const [pdfParsedContent, setPdfParsedContent] = useState(null);
    const [pdfHash, setPdfHash] = useState(null);

    // State for the Gemini API Analysis
    const [analysisData, setAnalysisData] = useState(null);
    const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);

    // User metrics
    const [xp, setXp] = useState(2450);
    const [understandingLevel, setUnderstandingLevel] = useState("Intermediate");
    const [lastScore, setLastScore] = useState(92);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    const toggleTheme = () => setIsDark(!isDark);

    const handleUploadSuccess = async (extractedText, hash) => {
        setPdfParsedContent(extractedText);
        setPdfHash(hash);

        // Automatically fetch Gemini Assessment right after successful extraction and hashing
        setIsLoadingAnalysis(true);
        try {
            const response = await getAssessment(hash, extractedText);
            if (response.success && response.data) {
                setAnalysisData(response.data);
            } else {
                console.error("Failed to load Gemini analysis", response);
            }
        } catch (e) {
            console.error("API error", e);
        } finally {
            setIsLoadingAnalysis(false);
        }
    };

    const handleComplete = (scoreEarned, percentage) => {
        setXp(x => x + scoreEarned);
        setCurrentView('home');
        setLastScore(Math.round(percentage));

        // Diagnostic classification logic
        const pct = percentage;
        if (pct < 40) setUnderstandingLevel("Beginner");
        else if (pct < 75) setUnderstandingLevel("Intermediate");
        else setUnderstandingLevel("Advanced");

        // Reset upload state to allow for next document
        setPdfParsedContent(null);
        setPdfHash(null);
        setAnalysisData(null);
    };

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-dark-900 overflow-hidden transition-colors duration-300">
            <Sidebar currentView={currentView} setCurrentView={setCurrentView} />

            <div className="flex-1 flex flex-col h-full overflow-hidden">
                <Navbar toggleTheme={toggleTheme} isDark={isDark} />

                <main className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-6xl mx-auto space-y-8">

                        {currentView === 'home' && (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {/* Analytic Cards Mocks */}
                                    <div className="bg-white dark:bg-dark-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                                        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Topic Understanding</h3>
                                        <p className={`text-3xl font-bold mt-2 ${understandingLevel === 'Advanced' ? 'text-green-500' : understandingLevel === 'Intermediate' ? 'text-primary-600' : 'text-orange-500'}`}>
                                            {understandingLevel}
                                        </p>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-4">
                                            {understandingLevel === "Advanced" && <div className="bg-green-500 h-2 rounded-full" style={{ width: '90%' }}></div>}
                                            {understandingLevel === "Intermediate" && <div className="bg-primary-500 h-2 rounded-full" style={{ width: '60%' }}></div>}
                                            {understandingLevel === "Beginner" && <div className="bg-orange-500 h-2 rounded-full" style={{ width: '25%' }}></div>}
                                        </div>
                                    </div>
                                    <div className="bg-white dark:bg-dark-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                                        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Experience Points</h3>
                                        <p className="text-3xl font-bold mt-2 text-yellow-500">{xp.toLocaleString()} XP</p>
                                        <p className="text-sm text-green-500 mt-4">Keep it up!</p>
                                    </div>
                                    <div className="bg-white dark:bg-dark-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                                        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Diagnostic Score</h3>
                                        <p className="text-3xl font-bold mt-2 text-green-500">{lastScore}%</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">Latest Evaluation</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div className="flex flex-col gap-6">
                                        {!pdfParsedContent && (
                                            <PDFUploader onUploadSuccess={handleUploadSuccess} />
                                        )}

                                        {isLoadingAnalysis && (
                                            <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 shadow-sm flex flex-col items-center">
                                                <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mb-4"></div>
                                                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Google Gemini is thinking...</h2>
                                                <p className="text-gray-500 dark:text-gray-400 text-center">Summarizing core topics and structuring lesson plans based on your PDF.</p>
                                            </div>
                                        )}

                                        {analysisData && (
                                            <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 shadow-lg">
                                                <div className="flex justify-between items-center mb-6">
                                                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Analysis Hub</h3>
                                                    <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full border border-green-200">Content Cached</span>
                                                </div>

                                                <div className="mb-6">
                                                    <h4 className="font-semibold text-primary-600 mb-2">Gemini Summary</h4>
                                                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{analysisData.summary}</p>
                                                </div>

                                                <div className="flex flex-wrap gap-2 mb-6">
                                                    {analysisData.topics?.map((topic, i) => (
                                                        <span key={i} className="bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-semibold px-3 py-1 rounded-full">
                                                            {topic}
                                                        </span>
                                                    ))}
                                                </div>

                                                <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">Choose Your Path:</h4>
                                                <div className="flex gap-4">
                                                    <button
                                                        onClick={() => setCurrentView('game')}
                                                        className="bg-primary-100 text-primary-700 hover:bg-primary-200 font-bold py-3 px-6 rounded-xl flex-1 transition-colors"
                                                    >
                                                        PLAY A GAME
                                                    </button>
                                                    <button
                                                        onClick={() => setCurrentView('quiz')}
                                                        className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-6 rounded-xl flex-1 transition-colors"
                                                    >
                                                        DIAGNOSTIC QUIZ
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="bg-white dark:bg-dark-800 p-8 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                                        <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">Extracted Key Concepts</h3>
                                        {analysisData ? (
                                            <ul className="space-y-4">
                                                {analysisData.key_concepts?.map((concept, i) => (
                                                    <li key={i} className="flex items-start gap-3 border-b border-gray-100 dark:border-gray-700 pb-4 last:border-0">
                                                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center shrink-0">{i + 1}</div>
                                                        <div>
                                                            <p className="font-semibold text-gray-800 dark:text-gray-200">{concept}</p>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <div className="text-center text-gray-500 mt-12">
                                                Upload a PDF to see the AI-extracted concepts here.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}

                        {currentView === 'game' && (
                            <GameMode questions={analysisData?.diagnostic_questions} onComplete={handleComplete} />
                        )}

                        {currentView === 'quiz' && (
                            <QuizMode questions={analysisData?.diagnostic_questions} onComplete={handleComplete} />
                        )}

                        {currentView === 'settings' && (
                            <SettingsView isDark={isDark} toggleTheme={toggleTheme} />
                        )}

                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardPage;
