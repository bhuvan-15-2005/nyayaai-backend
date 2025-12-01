import React, { useState, useCallback } from 'react';
import { DocumentAnalysis } from '../types';
import { analyzeDocument } from '../services/geminiService';
// FIX: Add DocumentMagnifyingGlassIcon to imports to resolve usage error.
import { DocumentPlusIcon, PhotoIcon, DocumentMagnifyingGlassIcon } from './icons/Icons';
import { useDropzone } from 'react-dropzone';

const languages = [
  { name: 'English', nativeName: 'English' },
  { name: 'Hindi', nativeName: 'हिन्दी' },
  { name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { name: 'Tamil', nativeName: 'தமிழ்' },
  { name: 'Telugu', nativeName: 'తెలుగు' },
  { name: 'Malayalam', nativeName: 'മലയാളം' },
  { name: 'Bengali', nativeName: 'বাংলা' },
  { name: 'Marathi', nativeName: 'मराठी' },
  { name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
];

// Helper function to convert file to base64
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            // remove the header: "data:*/*;base64,"
            resolve(result.split(',')[1]);
        };
        reader.onerror = error => reject(error);
    });
};

const DocumentAnalyzer: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [filePreview, setFilePreview] = useState<string | null>(null);
    const [language, setLanguage] = useState('English');
    const [analysis, setAnalysis] = useState<DocumentAnalysis | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            const selectedFile = acceptedFiles[0];
            setFile(selectedFile);
            setFilePreview(URL.createObjectURL(selectedFile));
            setAnalysis(null);
            setError(null);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': ['.jpeg', '.jpg', '.png'] },
        multiple: false,
    });

    const handleAnalyze = async () => {
        if (!file) {
            setError('Please upload a document image first.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setAnalysis(null);

        try {
            const imageData = await fileToBase64(file);
            const result = await analyzeDocument(imageData, file.type, language);
            setAnalysis(result);
        } catch (err) {
            const userFriendlyError = "Failed to analyze the document. The AI service might be busy. Please try again.";
            setError(userFriendlyError);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-glass backdrop-blur-xl p-6 sm:p-8 rounded-xl border border-white/10">
            <div className="flex items-center mb-6">
                <DocumentPlusIcon className="h-8 w-8 text-brand-cyan" />
                <h2 className="text-2xl sm:text-3xl font-bold ml-3 font-heading tracking-wider text-animated-gradient">AI Document Analyzer</h2>
            </div>
            <p className="mb-6 text-brand-light/70">
                Upload an image of a legal document (FIR, notice, agreement) to get a simple summary, key points, and jargon explanation in your chosen language.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Side: Upload */}
                <div className="space-y-4">
                    <div
                        {...getRootProps()}
                        className={`w-full p-6 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
                            ${isDragActive ? 'border-brand-cyan bg-brand-cyan/10' : 'border-white/20 hover:border-brand-cyan/50'}
                        `}
                    >
                        <input {...getInputProps()} />
                        <div className="flex flex-col items-center justify-center text-center">
                            <PhotoIcon className="h-12 w-12 text-brand-light/40 mb-2" />
                            <p className="font-semibold text-brand-light">
                                {isDragActive ? 'Drop the file here...' : 'Drag & drop a document image, or click to select'}
                            </p>
                            <p className="text-xs text-brand-light/50 mt-1">PNG, JPG up to 10MB</p>
                        </div>
                    </div>

                    {filePreview && (
                        <div className="p-2 border border-white/10 rounded-lg bg-brand-dark/20">
                            <img src={filePreview} alt="Document Preview" className="max-h-60 w-full object-contain rounded" />
                            <p className="text-center text-sm mt-2 text-brand-light/70">{file?.name}</p>
                        </div>
                    )}

                    <div>
                        <label htmlFor="language" className="block text-sm font-medium text-brand-light/80 mb-1">Analysis Language</label>
                        <select
                            id="language"
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="w-full pl-3 pr-10 py-2 text-base border-white/20 focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan sm:text-sm rounded-md bg-brand-blue/50 text-brand-light"
                        >
                            {languages.map(lang => <option key={lang.name} value={lang.name}>{lang.nativeName}</option>)}
                        </select>
                    </div>

                    <button
                        onClick={handleAnalyze}
                        disabled={!file || isLoading}
                        className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-semibold rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-glow-cyan disabled:from-slate-500 disabled:to-slate-600 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                             <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Analyzing...
                             </>
                        ) : 'Analyze Document'}
                    </button>
                    {error && <p className="text-red-400 text-center mt-2">{error}</p>}
                </div>

                {/* Right Side: Results */}
                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    {!analysis && !isLoading && (
                         <div className="h-full flex flex-col items-center justify-center text-center bg-brand-blue/20 rounded-lg p-8">
                             <DocumentMagnifyingGlassIcon className="h-16 w-16 text-brand-light/30" />
                             <p className="mt-4 text-brand-light/60">Your document analysis will appear here.</p>
                         </div>
                    )}
                    {analysis && (
                        <>
                            <div className="bg-brand-blue/30 p-4 rounded-lg border border-white/10">
                                <h3 className="font-bold text-lg text-brand-cyan mb-2">📄 Summary</h3>
                                <p className="text-brand-light/90">{analysis.summary}</p>
                            </div>
                            <div className="bg-brand-blue/30 p-4 rounded-lg border border-white/10">
                                <h3 className="font-bold text-lg text-brand-cyan mb-2">🔑 Key Points</h3>
                                <ul className="list-disc list-inside space-y-1 text-brand-light/90">
                                    {analysis.keyPoints.map((point, i) => <li key={i}>{point}</li>)}
                                </ul>
                            </div>
                             <div className="bg-brand-blue/30 p-4 rounded-lg border border-white/10">
                                <h3 className="font-bold text-lg text-brand-cyan mb-2">⚖️ Jargon Explained</h3>
                                <div className="space-y-2">
                                    {analysis.jargon.map((item, i) => (
                                        <div key={i}>
                                            <p className="font-semibold text-white">{item.term}</p>
                                            <p className="text-sm text-brand-light/80">{item.definition}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                             <div className="bg-brand-blue/30 p-4 rounded-lg border border-white/10">
                                <h3 className="font-bold text-lg text-brand-cyan mb-2">❗ Important Dates & Actions</h3>
                                <ul className="list-disc list-inside space-y-1 text-brand-light/90">
                                     {analysis.actions.map((action, i) => <li key={i}>{action}</li>)}
                                </ul>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

// FIX: Remove incorrect and redundant `require` statement. The `useDropzone` hook is already correctly imported via ES6 modules.

export default DocumentAnalyzer;
