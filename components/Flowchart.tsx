import React, { useState } from 'react';
import { FlowchartData } from '../types';

interface FlowchartProps {
  data: FlowchartData;
}

const Flowchart: React.FC<FlowchartProps> = ({ data }) => {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  const handleToggleStep = (id: number) => {
    setExpandedStep(expandedStep === id ? null : id);
  };

  return (
    <div className="p-2">
      <h3 className="text-lg font-bold text-brand-cyan mb-4 text-center">{data.title}</h3>
      <div className="flex flex-col items-center">
        {data.steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center w-full">
              <button
                onClick={() => handleToggleStep(step.id)}
                className="w-full max-w-sm bg-brand-blue border-2 border-brand-cyan/50 text-white font-semibold p-3 rounded-lg shadow-lg text-center transition-all duration-300 transform hover:scale-105 hover:border-brand-cyan hover:shadow-glow-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/80"
                aria-expanded={expandedStep === step.id}
              >
                <div className="flex items-center justify-center">
                   <span className="flex-shrink-0 bg-brand-cyan text-brand-dark font-bold rounded-full h-6 w-6 flex items-center justify-center text-sm mr-3">{step.id}</span>
                   <span className="flex-grow text-left">{step.title}</span>
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className={`w-4 h-4 text-brand-light/70 transition-transform duration-300 ${expandedStep === step.id ? 'transform rotate-180' : ''}`}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                   </svg>
                </div>
              </button>

              {expandedStep === step.id && (
                <div className="w-full max-w-sm mt-2 p-3 bg-brand-dark/30 rounded-lg border border-white/10">
                  <p className="text-sm text-brand-light/90">{step.details}</p>
                </div>
              )}
            </div>

            {index < data.steps.length - 1 && (
              <div className="h-8 w-px bg-brand-cyan/50 my-1" aria-hidden="true" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Flowchart;
