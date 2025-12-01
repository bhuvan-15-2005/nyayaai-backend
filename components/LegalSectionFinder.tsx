import React, { useState, useEffect, useRef } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
// FIX: Import the 'SpeechRecognition' type to resolve the "Cannot find name 'SpeechRecognition'" error.
import { LegalSection, SpeechRecognition } from '../types';
import { searchLegalSections } from '../services/geminiService';
import { SparklesIcon, MicrophoneIcon, DocumentMagnifyingGlassIcon, DocumentArrowDownIcon, StopIcon, ScaleIcon, CheckCircleIcon, XCircleIcon } from './icons/Icons';

// Note: Web Speech API type definitions have been moved to types.ts to be shared globally.

// Check for browser support outside the component
const isSpeechRecognitionSupported = typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

const LegalSectionFinder: React.FC = () => {
  const [description, setDescription] = useState<string>('');
  const [sections, setSections] = useState<LegalSection[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filterBailable, setFilterBailable] = useState<boolean | undefined>(undefined);
  const [filterCognizable, setFilterCognizable] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    if (!isSpeechRecognitionSupported) {
      console.warn("Speech recognition not supported by this browser.");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-IN'; // Optimized for Indian English

    recognition.onstart = () => {
      setIsListening(true);
      setIsSpeaking(false);
      setError(null);
    };
    
    recognition.onspeechstart = () => {
      setIsSpeaking(true);
    };
    
    recognition.onspeechend = () => {
      setIsSpeaking(false);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setDescription(prev => (prev ? prev + ' ' : '') + transcript);
    };
    
    recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            setError('Microphone access denied. Please enable it in your browser settings.');
        } else {
            setError(`Speech recognition error: ${event.error}`);
        }
    };
    
    recognition.onend = () => {
      setIsListening(false);
      setIsSpeaking(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const handleListen = () => {
    if (isLoading || !recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setError('Please provide a description of the incident.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setSections([]);
    try {
      const filters = {
        isBailable: filterBailable,
        isCognizable: filterCognizable,
      };
      const result = await searchLegalSections(description, filters);
      setSections(result);
    } catch (err) {
      const userFriendlyError = "An error occurred while analyzing the incident. The AI service may be temporarily unavailable. Please try again later.";
      setError(userFriendlyError);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDownloadPdf = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("NyayaAI - Legal Sections Report", 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Report generated on: ${new Date().toLocaleDateString()}`, 14, 28);


    doc.setFontSize(12);
    doc.text("Incident Description:", 14, 40);
    const splitDescription = doc.splitTextToSize(description, 180);
    doc.text(splitDescription, 14, 47);

    autoTable(doc, {
      startY: 50 + (splitDescription.length * 5),
      head: [['Section', 'Title', 'Punishment', 'Cognizable', 'Bailable']],
      body: sections.map(s => [
        s.section_no,
        s.title,
        s.punishment,
        s.cognizable ? 'Yes' : 'No',
        s.bailable ? 'Yes' : 'No',
      ]),
      theme: 'grid',
      headStyles: { fillColor: [49, 46, 129] }, // brand-purple
      didDrawPage: function (data) {
          // Footer
          // FIX: The property 'getNumberOfPages' does not exist on `doc.internal` according to the current TypeScript definitions.
          // Using `data.pageNumber` from the jspdf-autotable hook is the correct way to get the current page number.
          doc.setFontSize(10);
          doc.text('Page ' + data.pageNumber, data.settings.margin.left, doc.internal.pageSize.height - 10);
      },
      columnStyles: {
        0: { cellWidth: 25 },
        1: { cellWidth: 'auto' },
        2: { cellWidth: 'auto' },
        3: { cellWidth: 22 },
        4: { cellWidth: 20 },
      },
    });

    doc.save('NyayaAI_Legal_Report.pdf');
  };

  return (
    <div className="bg-glass backdrop-blur-xl p-6 sm:p-8 rounded-xl border border-white/10">
      <div className="flex items-center mb-6">
        <SparklesIcon className="h-8 w-8 text-brand-gold" />
        <h2 className="text-2xl sm:text-3xl font-bold ml-3 font-heading tracking-wider text-animated-gradient">AI Legal Section Finder</h2>
      </div>
      <p className="mb-6 text-brand-light/70">
        Describe the incident in plain language or use the microphone to speak. Our AI will suggest relevant legal sections.
      </p>

      <form onSubmit={handleSubmit}>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., Someone stole my wallet from my bag at the marketplace..."
          className="w-full h-32 p-4 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition duration-200"
          disabled={isLoading}
        />

        <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-sm font-semibold text-brand-cyan hover:underline"
            >
              {showAdvanced ? 'Hide' : 'Show'} Advanced Search
            </button>
        </div>

        {showAdvanced && (
          <div className="mt-4 p-4 bg-brand-blue/30 rounded-lg border border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-brand-light/80">Bailable Status</label>
                <select
                  value={filterBailable === undefined ? 'any' : String(filterBailable)}
                  onChange={(e) => setFilterBailable(e.target.value === 'any' ? undefined : e.target.value === 'true')}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-white/20 focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan sm:text-sm rounded-md bg-brand-blue text-brand-light"
                >
                  <option value="any">Any</option>
                  <option value="true">Bailable</option>
                  <option value="false">Non-Bailable</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-light/80">Cognizable Status</label>
                <select
                  value={filterCognizable === undefined ? 'any' : String(filterCognizable)}
                  onChange={(e) => setFilterCognizable(e.target.value === 'any' ? undefined : e.target.value === 'true')}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-white/20 focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan sm:text-sm rounded-md bg-brand-blue text-brand-light"
                >
                  <option value="any">Any</option>
                  <option value="true">Cognizable</option>
                  <option value="false">Non-Cognizable</option>
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="mt-4 flex items-center space-x-4">
            <button
              type="submit"
              disabled={isLoading || !description.trim()}
              className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-semibold rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-glow-cyan disabled:from-slate-500 disabled:to-slate-600 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : (
                 <>
                    <DocumentMagnifyingGlassIcon className="h-5 w-5 mr-2" />
                    Find Sections
                 </>
              )}
            </button>
             {isSpeechRecognitionSupported && (
                <button
                type="button"
                onClick={handleListen}
                disabled={isLoading}
                className={`p-3 rounded-full transition-all duration-300 transform ${
                    isListening
                      ? 'bg-red-600 text-white'
                      : 'bg-brand-blue/50 text-brand-light hover:bg-brand-blue'
                  } ${isSpeaking ? 'scale-110 ring-4 ring-red-400' : ''} ${
                    isListening && !isSpeaking ? 'animate-pulse' : ''
                  } disabled:bg-slate-500 disabled:cursor-not-allowed`}
                aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
              >
                {isListening ? <StopIcon className="h-6 w-6" /> : <MicrophoneIcon className="h-6 w-6" />}
              </button>
            )}
        </div>
      </form>

      {!isSpeechRecognitionSupported && <p className="mt-4 text-sm text-brand-light/60">Voice input is not supported by your browser.</p>}
      {error && <p className="mt-4 text-red-400">{error}</p>}
      
      {sections.length > 0 && !isLoading && (
        <div className="mt-6 text-right border-t border-white/10 pt-6">
            <button
                onClick={handleDownloadPdf}
                className="inline-flex items-center px-4 py-2 bg-brand-blue/50 border border-white/20 text-brand-light font-semibold rounded-lg hover:bg-brand-blue/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-cyan transition duration-300"
            >
                <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
                Download as PDF
            </button>
        </div>
      )}

      <div className="mt-8 space-y-4">
        {sections.map((section, index) => (
          <div key={index} className="border border-white/10 rounded-lg p-4 bg-brand-blue/30">
            <h3 className="text-xl font-bold text-brand-cyan">
              {section.section_no}: {section.title}
            </h3>
            <p className="mt-2 text-brand-light/80">{section.description}</p>
            <div className="mt-4 border-t border-white/10 pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                    <strong className="flex items-center text-white"><ScaleIcon className="h-4 w-4 mr-1.5 text-brand-light/70" />Punishment:</strong>
                    <p className="text-brand-light/70 pl-6">{section.punishment}</p>
                </div>
                <div>
                    <strong className="flex items-center text-white">
                        {section.cognizable ? <CheckCircleIcon className="h-5 w-5 mr-1.5 text-green-400" /> : <XCircleIcon className="h-5 w-5 mr-1.5 text-red-400" />}
                        Cognizable
                    </strong>
                    <p className="text-brand-light/70 pl-7">{section.cognizable ? 'Yes' : 'No'}</p>
                </div>
                 <div>
                    <strong className="flex items-center text-white">
                         {section.bailable ? <CheckCircleIcon className="h-5 w-5 mr-1.5 text-green-400" /> : <XCircleIcon className="h-5 w-5 mr-1.5 text-red-400" />}
                        Bailable
                    </strong>
                     <p className="text-brand-light/70 pl-7">{section.bailable ? 'Yes' : 'No'}</p>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LegalSectionFinder;