import React, { useCallback, useState } from 'react';
import { UploadCloud, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { uploadPdf } from '../../services/api';

const PDFUploader = ({ onUploadSuccess }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState('idle'); // idle, uploading, analyzing, success, error

    const handleDrag = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setIsDragging(true);
        } else if (e.type === "dragleave") {
            setIsDragging(false);
        }
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    }, []);

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = async (selectedFile) => {
        if (selectedFile.type !== 'application/pdf') {
            setStatus('error');
            return;
        }
        setFile(selectedFile);
        setStatus('uploading');

        try {
            setTimeout(() => setStatus('analyzing'), 500);
            const res = await uploadPdf(selectedFile);
            if (res.success) {
                setStatus('success');
                if (onUploadSuccess) onUploadSuccess(res.text, res.hash);
            } else {
                setStatus('error');
            }
        } catch (e) {
            console.error(e);
            setStatus('error');
        }
    };

    return (
        <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 transition-colors duration-300">
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Upload Material</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Upload a PDF to generate interactive lessons</p>

            <div
                className={`relative border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all duration-300 ${isDragging
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10'
                    : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-dark-700'
                    }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    accept=".pdf"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleChange}
                    disabled={status !== 'idle' && status !== 'error'}
                />

                {status === 'idle' && (
                    <>
                        <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-full flex items-center justify-center mb-4">
                            <UploadCloud size={32} />
                        </div>
                        <p className="text-lg font-medium text-gray-700 dark:text-gray-200">Drag & drop your PDF here</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">or click to browse files</p>
                    </>
                )}

                {status === 'error' && (
                    <>
                        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center mb-4">
                            <AlertCircle size={32} />
                        </div>
                        <p className="text-lg font-medium text-red-600 dark:text-red-400">Error processing your PDF</p>
                        <button
                            onClick={(e) => { e.stopPropagation(); setStatus('idle'); setFile(null); }}
                            className="mt-4 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-gray-800 dark:text-gray-200"
                        >
                            Try Again
                        </button>
                    </>
                )}

                {status === 'uploading' && (
                    <div className="flex flex-col items-center text-primary-500">
                        <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mb-4"></div>
                        <p className="text-lg font-medium">Uploading {file?.name}...</p>
                    </div>
                )}

                {status === 'analyzing' && (
                    <div className="flex flex-col items-center text-primary-500">
                        <div className="relative w-16 h-16 mb-4">
                            <div className="absolute inset-0 bg-primary-100 dark:bg-primary-900/30 rounded-full animate-ping"></div>
                            <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-dark-800 rounded-full z-10 border border-primary-200 dark:border-primary-800">
                                <FileText className="text-primary-500" size={24} />
                            </div>
                        </div>
                        <p className="text-lg font-medium">Analyzing content with AI...</p>
                        <p className="text-sm text-gray-400 mt-2">Extracting key concepts & generating questions</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="flex flex-col items-center text-green-500">
                        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
                            <CheckCircle size={32} />
                        </div>
                        <p className="text-lg font-medium mb-2">Analysis Complete!</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">PDF successfully processed</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PDFUploader;
