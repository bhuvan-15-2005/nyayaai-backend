import React, { useState, useEffect, useRef } from 'react';
import { getLegalGuidance } from '../services/geminiService';
// FIX: Import the 'SpeechRecognition' type to resolve the "Cannot find name 'SpeechRecognition'" error.
import { ChatMessage, SpeechRecognition } from '../types';
import { ChatBubbleLeftRightIcon, UserIcon, LanguageIcon, MicrophoneIcon, StopIcon } from './icons/Icons';
import Flowchart from './Flowchart';

const languages = [
  { name: 'English', nativeName: 'English', code: 'en-IN' },
  { name: 'Kannada', nativeName: 'ಕನ್ನಡ', code: 'kn-IN' },
  { name: 'Hindi', nativeName: 'हिन्दी', code: 'hi-IN' },
  { name: 'Tamil', nativeName: 'தமிழ்', code: 'ta-IN' },
  { name: 'Telugu', nativeName: 'తెలుగు', code: 'te-IN' },
  { name: 'Malayalam', nativeName: 'മലയാളം', code: 'ml-IN' },
  { name: 'Bengali', nativeName: 'বাংলা', code: 'bn-IN' },
  { name: 'Marathi', nativeName: 'मराठी', code: 'mr-IN' },
  { name: 'Gujarati', nativeName: 'ગુજરાતી', code: 'gu-IN' },
  { name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', code: 'pa-IN' },
];

const isSpeechRecognitionSupported = typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

const LegalGuideChatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [languageSelected, setLanguageSelected] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // State for voice input
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const baseTranscriptRef = useRef('');


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const showInitialLanguagePrompt = () => {
     const initialMessageText = `Namaste 🙏 I am NyayaAI.
I can help you understand what IPC section applies to your case and guide you on how to file an FIR or complaint — step by step.

Please choose your language to continue 👇`;
    setMessages([{ role: 'model', parts: [{ text: initialMessageText }] }]);
  }
  
  // Initialize Speech Recognition
  useEffect(() => {
    if (!isSpeechRecognitionSupported) {
      console.warn("Speech recognition not supported by this browser.");
      return;
    }
    
    // Stop any previous instance
    if (recognitionRef.current) {
        recognitionRef.current.stop();
    }

    if (selectedLanguage) {
      const languageInfo = languages.find(l => l.name === selectedLanguage);
      if (!languageInfo) return;

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = languageInfo.code;

      recognition.onstart = () => {
        setIsListening(true);
        setIsSpeaking(false);
      };

      recognition.onspeechstart = () => setIsSpeaking(true);
      recognition.onspeechend = () => setIsSpeaking(false);
      
      recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
                finalTranscript += transcript;
            } else {
                interimTranscript += transcript;
            }
        }
        
        if (finalTranscript) {
            baseTranscriptRef.current = (baseTranscriptRef.current ? baseTranscriptRef.current.trim() + ' ' : '') + finalTranscript.trim();
        }
        
        const fullTranscript = baseTranscriptRef.current + (interimTranscript ? (baseTranscriptRef.current ? ' ' : '') + interimTranscript : '');
        setInput(fullTranscript);
      };
      
      recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            setError('Microphone access denied. Please enable it in browser settings.');
        } else if (event.error === 'no-speech') {
            setError('No speech was detected. Please try again.');
        } else {
            setError(`Speech recognition error: ${event.error}`);
        }
        setIsListening(false);
        setIsSpeaking(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        setIsSpeaking(false);
      };
      
      recognitionRef.current = recognition;
    }

    return () => {
      recognitionRef.current?.stop();
    };

  }, [selectedLanguage]); // Re-initialize when language changes

  useEffect(() => {
    try {
        const savedLanguage = localStorage.getItem('nyayaai_language');
        if (savedLanguage) {
            setSelectedLanguage(savedLanguage);
            setLanguageSelected(true);

            const fetchWelcomeMessage = async () => {
                setIsLoading(true);
                try {
                    const welcomeText = await getLegalGuidance(`Greet me in ${savedLanguage} and tell me you are ready to help.`, []);
                    setMessages([{ role: 'model', parts: [{ text: welcomeText }] }]);
                } catch (err) {
                     const errorText = "🤖 I'm having trouble connecting right now. Please check your internet connection and try again in a few moments.";
                     setMessages([{ role: 'model', parts: [{ text: errorText }], isError: true }]);
                     console.error(err);
                } finally {
                    setIsLoading(false);
                }
            };
            fetchWelcomeMessage();
        } else {
            showInitialLanguagePrompt();
        }
    } catch (e) {
        console.error("Could not access localStorage. Starting with language selection.", e);
        showInitialLanguagePrompt();
    }
  }, []);

  const handleLanguageSelect = async (language: { name: string, nativeName: string }) => {
    const userMessage: ChatMessage = { role: 'user', parts: [{ text: `I choose ${language.name}` }] };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      localStorage.setItem('nyayaai_language', language.name);
      setSelectedLanguage(language.name);
      const history: ChatMessage[] = [...messages, userMessage];
      const botResponseText = await getLegalGuidance(`I've selected ${language.name}. Please greet me in this language and await my query.`, history);
      const botMessage: ChatMessage = { role: 'model', parts: [{ text: botResponseText }] };
      setMessages(prev => [...prev, botMessage]);
      setLanguageSelected(true);
    } catch (err) {
      const errorText = "🤖 I'm having trouble connecting right now. Please check your internet connection and try again in a few moments.";
      const errorMessage: ChatMessage = { role: 'model', parts: [{ text: errorText }], isError: true };
      setMessages(prev => [...prev, errorMessage]);
      setError("AI service connection failed."); // For console logging
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetLanguage = () => {
      try {
          localStorage.removeItem('nyayaai_language');
      } catch (e) {
          console.error("Could not remove item from localStorage.", e);
      }
      setLanguageSelected(false);
      setSelectedLanguage(null);
      showInitialLanguagePrompt();
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
    const userInput = input.trim();
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const history = [...messages, userMessage];
      console.log('💬 Sending message to chatbot:', userInput);
      const botResponseText = await getLegalGuidance(userInput, history);
      console.log('💬 Received chatbot response:', botResponseText.substring(0, 100) + '...');
      
      let botMessage: ChatMessage;

      try {
          const cleanedJsonString = botResponseText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
          const parsedResponse = JSON.parse(cleanedJsonString);
          if (parsedResponse.flowchart) {
              botMessage = { role: 'model', parts: [], flowchart: parsedResponse.flowchart };
          } else {
              botMessage = { role: 'model', parts: [{ text: botResponseText }] };
          }
      } catch (jsonError) {
          botMessage = { role: 'model', parts: [{ text: botResponseText }] };
      }
      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      console.error('❌ Chatbot error:', err);
      const errorText = "🤖 My apologies, I encountered an error and could not process your request. Could you please try rephrasing or ask again shortly?";
      const errorMessage: ChatMessage = { role: 'model', parts: [{ text: errorText }], isError: true };
      setMessages(prev => [...prev, errorMessage]);
      setError("Failed to get a response from the AI service.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleListen = () => {
    if (isLoading || !recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setError(null);
      baseTranscriptRef.current = input;
      recognitionRef.current.start();
    }
  };

  return (
    <div className="bg-glass backdrop-blur-xl rounded-xl border border-white/10 flex flex-col h-[calc(100vh-10rem)] max-h-[800px]">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center">
            <ChatBubbleLeftRightIcon className="h-8 w-8 text-brand-cyan" />
            <h2 className="text-xl sm:text-2xl font-bold ml-3 font-heading tracking-wider text-animated-gradient">Legal Guide Chatbot</h2>
        </div>
        {languageSelected && (
            <button onClick={resetLanguage} className="flex items-center text-xs text-brand-light/60 hover:text-white transition-colors p-2 rounded-md hover:bg-white/10">
                <LanguageIcon className="h-4 w-4 mr-1.5"/>
                Change Language
            </button>
        )}
      </div>

      <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="space-y-6">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'model' && (
                <div className="w-8 h-8 rounded-full bg-brand-purple flex items-center justify-center flex-shrink-0">
                  <ChatBubbleLeftRightIcon className="h-5 w-5 text-white" />
                </div>
              )}
              <div
                className={`max-w-xl p-3 rounded-xl transition-colors duration-300 ${
                  msg.isError
                    ? 'bg-red-900/50 border border-red-500/50 text-red-300 rounded-bl-none'
                    : msg.role === 'user'
                    ? 'bg-brand-blue text-white rounded-br-none'
                    : 'bg-brand-blue/50 text-brand-light rounded-bl-none'
                }`}
              >
                 {msg.flowchart ? (
                    <Flowchart data={msg.flowchart} />
                  ) : (
                    <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{msg.parts[0]?.text}</p>
                  )}
              </div>
               {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center flex-shrink-0">
                  <UserIcon className="h-5 w-5 text-brand-light" />
                </div>
              )}
            </div>
          ))}
           {isLoading && (
            <div className="flex items-start gap-3">
               <div className="w-8 h-8 rounded-full bg-brand-purple flex items-center justify-center flex-shrink-0">
                  <ChatBubbleLeftRightIcon className="h-5 w-5 text-white" />
                </div>
              <div className="max-w-lg p-3 rounded-lg bg-brand-blue/50">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-brand-light/70 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-brand-light/70 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-brand-light/70 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
         {!languageSelected && !isLoading && (
            <div className="mt-4 p-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.name}
                  onClick={() => handleLanguageSelect(lang)}
                  className="p-2 border border-white/10 rounded-lg text-center text-sm font-medium text-brand-light bg-brand-blue/30 hover:bg-brand-blue/70 transition"
                >
                  {lang.nativeName}
                </button>
              ))}
            </div>
          )}
      </div>
      
      {languageSelected && (
         <div className="p-4 border-t border-white/10">
            <form onSubmit={handleSendMessage} className="flex items-center space-x-2 sm:space-x-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about legal procedures or use the mic..."
                className="flex-1 w-full px-4 py-2 border border-white/20 rounded-full bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition duration-200"
                disabled={isLoading}
              />
              {isSpeechRecognitionSupported && (
                 <button
                    type="button"
                    onClick={handleListen}
                    disabled={isLoading}
                    className={`p-2.5 rounded-full transition-all duration-300 transform ${
                        isListening
                          ? 'bg-red-600 text-white'
                          : 'bg-brand-blue/50 text-brand-light hover:bg-brand-blue'
                      } ${isSpeaking ? 'scale-110 ring-4 ring-red-400' : ''} ${
                        isListening && !isSpeaking ? 'animate-pulse' : ''
                      } disabled:bg-slate-500 disabled:cursor-not-allowed`}
                    aria-label={isListening ? 'Stop recording' : 'Start recording'}
                  >
                    {isListening ? <StopIcon className="h-5 w-5" /> : <MicrophoneIcon className="h-5 w-5" />}
                  </button>
              )}
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="px-6 py-2.5 bg-brand-cyan text-white font-semibold rounded-full hover:bg-brand-cyan/80 disabled:bg-slate-600 disabled:cursor-not-allowed transition duration-300"
              >
                Send
              </button>
            </form>
             {error && <p className="text-red-400 text-xs text-center mt-2">{error}</p>}
          </div>
      )}
    </div>
  );
};

export default LegalGuideChatbot;