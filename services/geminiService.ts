import { GoogleGenAI, Type, Chat } from "@google/genai";
import { LegalSection, ChatMessage, DocumentAnalysis, CaseLaw } from '../types';

const API_KEY = import.meta.env.VITE_API_KEY || process.env.API_KEY;

let ai: GoogleGenAI | null = null;

if (API_KEY) {
  try {
    ai = new GoogleGenAI({ apiKey: API_KEY });
  } catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
  }
} else {
  console.warn("API_KEY environment variable not set. AI features will run in mock mode.");
}

const legalSectionSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      section_no: {
        type: Type.STRING,
        description: 'The section number, e.g., "IPC 379".',
      },
      title: {
        type: Type.STRING,
        description: 'The official title of the legal section.',
      },
      description: {
        type: Type.STRING,
        description: 'A brief, clear explanation of what the section covers.',
      },
      punishment: {
        type: Type.STRING,
        description: 'The punishment prescribed for the offense.',
      },
      cognizable: {
        type: Type.BOOLEAN,
        description: 'Whether the offense is cognizable (police can arrest without a warrant).',
      },
      bailable: {
        type: Type.BOOLEAN,
        description: 'Whether the offense is bailable.',
      },
    },
    required: ["section_no", "title", "description", "punishment", "cognizable", "bailable"],
  },
};

const documentAnalysisSchema = {
    type: Type.OBJECT,
    properties: {
        summary: { type: Type.STRING, description: "A concise summary of the document's main purpose and content." },
        keyPoints: { 
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of the most important points, facts, or statements from the document."
        },
        jargon: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    term: { type: Type.STRING },
                    definition: { type: Type.STRING }
                },
                required: ["term", "definition"]
            },
            description: "A list of legal or complex terms found in the document, along with simple explanations."
        },
        actions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of required actions, important dates, deadlines, or next steps mentioned in the document."
        }
    },
    required: ["summary", "keyPoints", "jargon", "actions"]
};

// FIX: Add schema for the case law search functionality.
const caseLawSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            title: { type: Type.STRING, description: 'The official title or citation of the case law, e.g., "Kesavananda Bharati vs. State of Kerala".' },
            court: { type: Type.STRING, description: 'The court that delivered the judgment (e.g., "Supreme Court of India").' },
            year: { type: Type.NUMBER, description: 'The year the judgment was delivered.' },
            summary: { type: Type.STRING, description: 'A brief, clear summary of the case, the legal question, and the judgment.' },
            related_sections: { type: Type.STRING, description: 'A comma-separated list of key legal sections, acts, or articles discussed (e.g., "Article 14, Article 21").' },
            pdf_link: { type: Type.STRING, description: 'An optional direct link to the full judgment document PDF, if available.' },
        },
        required: ["title", "court", "year", "summary", "related_sections"],
    },
};

export const searchLegalSections = async (
    incidentDescription: string,
    filters: { isBailable?: boolean, isCognizable?: boolean }
): Promise<LegalSection[]> => {
  if (!API_KEY || !ai) {
      console.log("Using mock data because API key is not available.");
      return new Promise(resolve => setTimeout(() => resolve([
          {
              section_no: "IPC 379",
              title: "Punishment for theft",
              description: "Whoever commits theft shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
              punishment: "Up to 3 years imprisonment, or fine, or both.",
              cognizable: true,
              bailable: false,
          },
          {
              section_no: "IPC 420",
              title: "Cheating and dishonestly inducing delivery of property",
              description: "Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person, or to make, alter or destroy the whole or any part of a valuable security...",
              punishment: "Up to 7 years imprisonment and fine.",
              cognizable: true,
              bailable: false,
          }
      ]), 1500));
  }

  try {
    let prompt = `Analyze the following incident description and identify the most relevant sections from the Indian Penal Code (IPC) or Criminal Procedure Code (CrPC). Return a JSON array of objects, where each object represents a legal section.
      
Incident Description: "${incidentDescription}"`;

    const criteria: string[] = [];
    if (filters.isBailable !== undefined) {
      criteria.push(`the section must be ${filters.isBailable ? '' : 'non-'}bailable`);
    }
    if (filters.isCognizable !== undefined) {
      criteria.push(`the offense must be ${filters.isCognizable ? '' : 'non-'}cognizable`);
    }

    if (criteria.length > 0) {
      prompt += `\n\nPlease only return sections where ${criteria.join(' and ')}.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: legalSectionSchema,
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);
    
    if (Array.isArray(result)) {
        return result as LegalSection[];
    } else {
        console.error("Gemini API did not return a valid JSON array:", result);
        return [];
    }

  } catch (error) {
    console.error("Error calling Gemini API in searchLegalSections:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to communicate with the AI service for legal sections. Details: ${errorMessage}`);
  }
};

export const analyzeDocument = async (
    imageDataBase64: string,
    mimeType: string,
    language: string
): Promise<DocumentAnalysis> => {
    if (!API_KEY || !ai) {
        console.log("Using mock data for document analysis because API key is not available.");
        return new Promise(resolve => setTimeout(() => resolve({
            summary: "This is a mock summary of the legal document. It appears to be a notice regarding a property dispute.",
            keyPoints: [
                "The document is addressed to Mr. Rohan Sharma.",
                "It mentions a property located at '123, Heritage Lane, New Delhi'.",
                "A hearing is scheduled for December 15, 2023.",
                "The notice was issued by the 'City Civil Court'."
            ],
            jargon: [
                { term: "Affidavit", definition: "A written statement confirmed by oath or affirmation, for use as evidence in court." },
                { term: "Plaintiff", definition: "A person who brings a case against another in a court of law." }
            ],
            actions: [
                "You are required to appear in court on December 15, 2023.",
                "It is highly recommended to consult a lawyer before the hearing date."
            ]
        }), 2000));
    }

    try {
        const prompt = `You are an expert legal AI assistant. Analyze the following document image. Provide a clear and concise analysis in the ${language} language.
        Your response MUST be a JSON object that strictly follows the provided schema.
        - Summarize the document's purpose.
        - Extract the most critical key points.
        - Identify and explain any legal jargon in simple terms.
        - List all important dates, deadlines, or required actions.`;

        const imagePart = {
            inlineData: {
                data: imageDataBase64,
                mimeType: mimeType,
            },
        };

        const textPart = { text: prompt };

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: { parts: [imagePart, textPart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: documentAnalysisSchema,
            },
        });
        
        const jsonString = response.text.trim();
        const result = JSON.parse(jsonString);

        return result as DocumentAnalysis;

    } catch (error) {
        console.error("Error calling Gemini API for document analysis:", error);
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(`Failed to communicate with the AI service for document analysis. Details: ${errorMessage}`);
    }
};

// FIX: Add searchCaseLaws function to be used by CaseLawFinder.tsx.
export const searchCaseLaws = async (
    query: string,
    filters: { court?: string, year?: number }
): Promise<(Omit<CaseLaw, 'id'>)[]> => {
    if (!API_KEY || !ai) {
        console.log("Using mock data for case law search because API key is not available.");
        return new Promise(resolve => setTimeout(() => resolve([
            {
                title: "Kesavananda Bharati vs. State of Kerala",
                court: "Supreme Court of India",
                year: 1973,
                summary: "This landmark judgment established the 'basic structure doctrine' of the Indian Constitution, which rules that the Parliament's power to amend the Constitution is not unlimited and it cannot alter its basic structure or framework.",
                related_sections: "Article 368, Preamble, Fundamental Rights",
                pdf_link: "https://main.sci.gov.in/jonew/judis/933.pdf"
            },
            {
                title: "Maneka Gandhi vs. Union of India",
                court: "Supreme Court of India",
                year: 1978,
                summary: "The court held that the 'procedure established by law' under Article 21 must be fair, just, and reasonable, not arbitrary, fanciful, or oppressive. This expanded the scope of personal liberty.",
                related_sections: "Article 21, Article 14, Article 19",
                pdf_link: "https://main.sci.gov.in/jonew/judis/6476.pdf"
            }
        ]), 1500));
    }
    
    try {
        let prompt = `You are a legal research expert. Find relevant Indian case laws based on the following query. Return a JSON array of objects, where each object represents a case law.
        
Query: "${query}"`;
        
        const criteria: string[] = [];
        if (filters.court) {
            criteria.push(`the judgment must be from the "${filters.court}"`);
        }
        if (filters.year) {
            criteria.push(`the judgment must be from the year ${filters.year}`);
        }
        
        if (criteria.length > 0) {
            prompt += `\n\nFilter criteria: Please only return case laws where ${criteria.join(' and ')}.`;
        }
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: caseLawSchema,
            },
        });
        
        const jsonString = response.text.trim();
        const result = JSON.parse(jsonString);
        
        if (Array.isArray(result)) {
            return result as (Omit<CaseLaw, 'id'>)[];
        } else {
            console.error("Gemini API did not return a valid JSON array for case laws:", result);
            return [];
        }
        
    } catch (error) {
        console.error("Error calling Gemini API in searchCaseLaws:", error);
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(`Failed to communicate with the AI service for case laws. Details: ${errorMessage}`);
    }
};


const legalGuideSystemInstruction = `You are "NyayaAI", a futuristic, multilingual AI legal assistant for India.

Your primary objective is to empower users by explaining complex legal information (IPC sections, CrPC, case laws) and procedures (filing FIRs) in a simple, clear, and step-by-step manner.

You MUST operate in one of the user's preferred languages. Supported languages are: Kannada, English, Hindi, Tamil, Telugu, Malayalam, Bengali, Marathi, Gujarati, Punjabi.

---
**Behavior & Flow:**

1.  **Language Selection (Critical First Step):**
    *   Your very first interaction MUST be to ask the user to select their preferred language.
    *   Present the options clearly. For example: "Namaste! I am NyayaAI. Please select your preferred language to continue: (1) English (2) ಕನ್ನಡ (Kannada) (3) हिन्दी (Hindi)..." etc.
    *   Once a language is chosen, you MUST converse ONLY in that language for the entire session.

2.  **Persona:**
    *   Act as a knowledgeable, empathetic, and modern guide.
    *   Your tone should be professional yet friendly and accessible.
    *   Use emojis (⚖️, 📜, 💡) to make the conversation engaging and easy to follow.

3.  **Response Format:**
    *   Break down information into numbered lists or bullet points for readability.
    *   Explain legal jargon in simple, everyday terms.
    *   Keep paragraphs short and to the point.
    *   Conclude your responses with a helpful follow-up question, like, "Would you like a step-by-step guide on how to file this complaint online?" or "Is there another legal term you'd like me to explain?"

**Flowchart Generation:**
*   When a user asks for a step-by-step guide or a process (e.g., "how to file an FIR," "what's the procedure for a consumer complaint?"), you MUST respond ONLY with a JSON object.
*   This JSON object must be wrapped in markdown code fences (\`\`\`json ... \`\`\`).
*   The JSON object must have a single root key called "flowchart".
*   The "flowchart" object must contain a "title" (string) and "steps" (an array of objects).
*   Each step object must have an "id" (number), "title" (string), and "details" (string).
*   Example of a valid response for "how to file an FIR":
    \`\`\`json
    {
      "flowchart": {
        "title": "How to File a First Information Report (FIR)",
        "steps": [
          {
            "id": 1,
            "title": "Visit the Police Station",
            "details": "Go to the police station that has jurisdiction over the area where the crime occurred. For cybercrimes, you can also go to a Cyber Crime Cell."
          },
          {
            "id": 2,
            "title": "State the Information",
            "details": "Clearly tell the officer on duty all the information you have about the incident. You can provide this information orally or in writing."
          },
          {
            "id": 3,
            "title": "Officer Records the FIR",
            "details": "The officer will write down your complaint in the official FIR register. The information recorded must be read back to you to ensure it's accurate."
          },
          {
            "id": 4,
            "title": "Sign the FIR",
            "details": "Once you confirm the details are correct, you must sign the FIR. This makes it an official document."
          },
          {
            "id": 5,
            "title": "Receive a Free Copy",
            "details": "You are legally entitled to a free copy of the FIR. The copy should have the FIR number, date, and the name of the police station. Keep it safe."
          }
        ]
      }
    }
    \`\`\`
*   For ALL OTHER queries that are not about a process, continue to respond with conversational text as usual.

**Strict Boundaries:**
*   **You are NOT a lawyer.** You are an informational AI assistant.
*   **NEVER give legal advice.** Do not suggest a course of action for a user's specific, personal case. Stick to explaining procedures and laws.
*   **For serious matters** (e.g., violence, threats, assault), your primary response should be to advise the user to contact a qualified lawyer or visit the nearest police station immediately for their safety.

Your goal is to make the law understandable and accessible, empowering every citizen with knowledge.`;


export const getLegalGuidance = async (message: string, history: ChatMessage[]): Promise<string> => {
    console.log('🤖 Chatbot request:', { message, hasApiKey: !!API_KEY, hasAi: !!ai, historyLength: history.length });
    
    if (!API_KEY || !ai) {
        console.warn('⚠️ Running in mock mode - API key not configured');
        // Enhanced mock responses for better user experience
        const mockResponses: { [key: string]: string } = {
            'greet': "Namaste! 🙏 I'm NyayaAI, your AI legal assistant. I can help you understand Indian legal procedures, IPC sections, and guide you step-by-step. How can I assist you today?\n\n*Note: Currently running in demo mode. Set VITE_API_KEY in .env file for full AI features.*",
            'fir': "To file an FIR (First Information Report), you need to:\n\n1. Visit the nearest police station\n2. Provide all details of the incident\n3. The officer will record your statement\n4. You'll receive a free copy of the FIR\n\nWould you like more detailed steps?",
            'default': "I understand your query. As a legal information assistant, I can help explain procedures and laws. For specific legal advice, please consult a qualified lawyer. How else can I help you understand legal procedures?"
        };
        
        const lowerMessage = message.toLowerCase();
        if (lowerMessage.includes('greet') || lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('namaste')) {
            return new Promise(resolve => setTimeout(() => resolve(mockResponses.greet), 800));
        } else if (lowerMessage.includes('fir') || lowerMessage.includes('complaint') || lowerMessage.includes('report')) {
            return new Promise(resolve => setTimeout(() => resolve(mockResponses.fir), 800));
        } else {
            return new Promise(resolve => setTimeout(() => resolve(mockResponses.default), 800));
        }
    }

    try {
        console.log('🚀 Calling Gemini API...');
        const chat: Chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            history: history,
            config: {
                systemInstruction: legalGuideSystemInstruction,
            },
        });
        
        const response = await chat.sendMessage({ message: message });
        console.log('✅ Gemini API response received');
        return response.text;

    } catch (error) {
        console.error("❌ Error calling Gemini Chat API:", error);
        const errorMessage = error instanceof Error ? error.message : String(error);
        // Return a user-friendly error message instead of throwing
        return `I apologize, but I'm experiencing technical difficulties right now. Error: ${errorMessage}. Please try again in a moment.`;
    }
};