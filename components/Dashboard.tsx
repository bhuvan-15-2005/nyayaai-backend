
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AppView } from '../types';
import { DocumentMagnifyingGlassIcon, MegaphoneIcon, ShieldExclamationIcon, ChatBubbleLeftRightIcon, LibraryIcon, DocumentPlusIcon, ShieldCheckIcon, BookOpenIcon, ChartBarIcon } from './icons/Icons';

interface DashboardProps {
  setCurrentView: (view: AppView) => void;
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-glass backdrop-blur-md p-5 rounded-xl flex items-center space-x-4 border border-white/10 transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
    <div className="bg-brand-cyan/20 p-3 rounded-full">
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-brand-light/70">{title}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </div>
);

const QuickActionButton: React.FC<{ title: string; onClick: () => void; icon: React.ReactNode }> = ({ title, onClick, icon }) => (
  <button onClick={onClick} className="bg-glass backdrop-blur-md p-6 rounded-xl flex flex-col items-center justify-center text-center transition-all duration-300 transform hover:-translate-y-1 border border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:ring-offset-2 focus:ring-offset-brand-dark hover:border-brand-cyan/50">
    <div className="bg-brand-purple text-white p-4 rounded-full mb-4 transition-shadow duration-300 group-hover:shadow-glow-cyan">
      {icon}
    </div>
    <p className="font-semibold text-brand-light">{title}</p>
  </button>
);

const chartData = [
  { name: 'Jan', ActiveCases: 40, ResolvedCases: 24 },
  { name: 'Feb', ActiveCases: 30, ResolvedCases: 13 },
  { name: 'Mar', ActiveCases: 20, ResolvedCases: 48 },
  { name: 'Apr', ActiveCases: 27, ResolvedCases: 39 },
  { name: 'May', ActiveCases: 18, ResolvedCases: 48 },
  { name: 'Jun', ActiveCases: 23, ResolvedCases: 38 },
  { name: 'Jul', ActiveCases: 34, ResolvedCases: 43 },
];

const Dashboard: React.FC<DashboardProps> = ({ setCurrentView }) => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-1 font-heading tracking-wider text-animated-gradient">Dashboard</h2>
        <p className="text-brand-light/70">Welcome to your legal advisory dashboard.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total FIRs" value="1,287" icon={<ShieldExclamationIcon className="h-6 w-6 text-brand-cyan" />} />
        <StatCard title="Legal Sections" value="511 IPC" icon={<DocumentMagnifyingGlassIcon className="h-6 w-6 text-brand-cyan" />} />
        <StatCard title="Civic Complaints" value="452" icon={<MegaphoneIcon className="h-6 w-6 text-brand-cyan" />} />
        <StatCard title="Active Cases" value="92" icon={<ChartBarIcon className="h-6 w-6 text-brand-cyan" />} />
      </div>

      <div>
        <h3 className="text-2xl font-bold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          <QuickActionButton title="Legal Chatbot" onClick={() => setCurrentView(AppView.LEGAL_GUIDE_CHATBOT)} icon={<ChatBubbleLeftRightIcon className="h-8 w-8" />} />
          <QuickActionButton title="Find Sections" onClick={() => setCurrentView(AppView.LEGAL_SECTION_FINDER)} icon={<DocumentMagnifyingGlassIcon className="h-8 w-8" />} />
          <QuickActionButton title="Constitution" onClick={() => setCurrentView(AppView.CONSTITUTION_EXPLORER)} icon={<LibraryIcon className="h-8 w-8" />} />
          <QuickActionButton title="Find Case Law" onClick={() => setCurrentView(AppView.CASE_LAW_FINDER)} icon={<BookOpenIcon className="h-8 w-8" />} />
          <QuickActionButton title="Analyze Doc" onClick={() => setCurrentView(AppView.DOCUMENT_ANALYZER)} icon={<DocumentPlusIcon className="h-8 w-8" />} />
          <QuickActionButton title="Your Rights" onClick={() => setCurrentView(AppView.RIGHTS_GUIDES)} icon={<ShieldCheckIcon className="h-8 w-8" />} />
          <QuickActionButton title="FIR Reports" onClick={() => setCurrentView(AppView.FIR_REPORTS)} icon={<ShieldExclamationIcon className="h-8 w-8" />} />
          <QuickActionButton title="Report Issue" onClick={() => setCurrentView(AppView.CIVIC_COMPLAINT_REPORTER)} icon={<MegaphoneIcon className="h-8 w-8" />} />
        </div>
      </div>
      
      <div className="bg-glass backdrop-blur-md p-6 rounded-xl border border-white/10">
        <h3 className="text-xl font-bold mb-4 text-white">Case Analytics</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(226, 232, 240, 0.1)" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.8)',
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  borderRadius: '0.5rem'
                }}
                itemStyle={{ color: '#e2e8f0' }}
                labelStyle={{ color: '#cbd5e1' }}
              />
              <Legend wrapperStyle={{ color: '#e2e8f0' }} />
              <Line type="monotone" dataKey="ActiveCases" stroke="#f59e0b" strokeWidth={2} activeDot={{ r: 8, fill: '#f59e0b' }} dot={{ stroke: '#f59e0b', strokeWidth: 1, r: 4 }} />
              <Line type="monotone" dataKey="ResolvedCases" stroke="#0891b2" strokeWidth={2} activeDot={{ r: 8, fill: '#0891b2' }} dot={{ stroke: '#0891b2', strokeWidth: 1, r: 4 }}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
