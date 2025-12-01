import React, { useState, useMemo, useEffect } from 'react';
import { FirReport } from '../types';
import {
  CreateFirReportPayload,
  createFIRReport,
  deleteFIRReport,
  getFIRReports,
} from '../services/api';
import {
  PencilIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  SparklesIcon,
} from './icons/Icons';

type StatusFilter = 'All' | FirReport['status'];

const createInitialForm = (): CreateFirReportPayload => ({
  complainantName: '',
  incidentDescription: '',
  date: new Date().toISOString().split('T')[0],
  stationName: '',
  sectionsApplied: '',
  status: 'Pending',
});

const FirReports: React.FC<{ isOfficer: boolean }> = ({ isOfficer }) => {
  const [reports, setReports] = useState<FirReport[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formValues, setFormValues] = useState<CreateFirReportPayload>(createInitialForm());
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadReports = async () => {
      try {
        console.log('📥 Loading FIR reports from backend...');
        const data = await getFIRReports();
        setReports(data);
        console.log(`✅ Loaded ${data.length} FIR reports:`, data);
      } catch (error) {
        console.error('❌ Error loading FIR reports:', error);
        alert('Failed to load FIR reports. Please check if the backend server is running on http://127.0.0.1:8000');
      }
    };

    loadReports();
  }, []);

  const statusSummary = useMemo(() => {
    return reports.reduce<Record<FirReport['status'], number>>(
      (acc, report) => {
        acc[report.status] = (acc[report.status] || 0) + 1;
        return acc;
      },
      {
        Pending: 0,
        'Under Investigation': 0,
        Resolved: 0,
        Closed: 0,
      } as Record<FirReport['status'], number>
    );
  }, [reports]);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesSearch =
        report.complainantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.stationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.incidentDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.sectionsApplied.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === 'All' ? true : report.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [reports, searchTerm, statusFilter]);

  const getStatusClass = (status: FirReport['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-400/20 text-amber-300';
      case 'Under Investigation':
        return 'bg-cyan-400/20 text-cyan-300';
      case 'Resolved':
        return 'bg-green-400/20 text-green-300';
      case 'Closed':
        return 'bg-slate-400/20 text-slate-300';
      default:
        return 'bg-slate-400/20 text-slate-300';
    }
  };

  const resetForm = () => {
    setFormValues(createInitialForm());
    setFormError(null);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this FIR?')) return;

    try {
      await deleteFIRReport(id);
      setReports((prev) => prev.filter((report) => report.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Could not delete FIR. Please verify backend connectivity.');
    }
  };

  const handleCreateReport = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);

    if (!formValues.complainantName.trim() || !formValues.incidentDescription.trim()) {
      setFormError('Complainant name and incident description are required.');
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await createFIRReport(formValues);
      console.log('FIR created successfully:', created);
      setReports((prev) => [created, ...prev]);
      setIsModalOpen(false);
      resetForm();
    } catch (error: any) {
      console.error('Failed to create FIR', error);
      const errorMessage = error?.response?.data?.detail || error?.message || 'Unable to create FIR. Please check if the backend server is running and try again.';
      setFormError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="bg-glass backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-white/10 space-y-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <SparklesIcon className="w-32 h-32 text-brand-cyan absolute -top-8 -right-8 animate-spin-slow" />
        </div>
        <div className="relative">
          <div className="sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-light/50">Command Centre</p>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-wider text-animated-gradient">
                FIR Intelligence Hub
              </h2>
              <p className="mt-2 text-brand-light/70">
                Track high-priority incidents, collaborate with stations, and close cases faster.
              </p>
            </div>
            {isOfficer && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-4 sm:mt-0 inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-semibold rounded-xl transition-all duration-300 ease-in-out transform hover:-translate-y-0.5 hover:shadow-glow-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:ring-offset-2 focus:ring-offset-brand-dark"
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                Log New FIR
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {(['Pending', 'Under Investigation', 'Resolved', 'Closed'] as FirReport['status'][]).map(
              (status) => (
                <div
                  key={status}
                  className="bg-brand-blue/30 border border-white/10 rounded-xl p-4 hover:border-brand-cyan/40 transition duration-300"
                >
                  <p className="text-sm text-brand-light/60">{status}</p>
                  <p className="text-3xl font-bold text-white mt-1">{statusSummary[status] ?? 0}</p>
                  <div className={`mt-3 inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-full ${getStatusClass(status)}`}>
                    {statusSummary[status] ? `${Math.round((statusSummary[status] / Math.max(reports.length, 1)) * 100)}%` : '0%'}
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-brand-light/40" />
            </div>
            <input
              type="text"
              placeholder="Search complainant, station or legal section..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition duration-200"
            />
          </div>
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="w-full px-4 py-2.5 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Under Investigation">Under Investigation</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-brand-blue/30">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-brand-light/60 uppercase">Complainant</th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-brand-light/60 uppercase">Station</th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-brand-light/60 uppercase">Sections</th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-brand-light/60 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-brand-light/60 uppercase">Date</th>
                {isOfficer && (
                  <th className="px-6 py-3 text-right text-xs font-medium tracking-wider text-brand-light/60 uppercase">
                    Actions
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="bg-transparent divide-y divide-white/10">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-brand-blue/10 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-white font-semibold">{report.complainantName}</div>
                    <p className="text-xs text-brand-light/60 mt-1 overflow-hidden text-ellipsis">
                      {report.incidentDescription}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-brand-light/70">
                    {report.stationName}
                  </td>

                  <td className="px-6 py-4 text-sm text-brand-light/60">
                    {report.sectionsApplied || 'N/A'}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getStatusClass(report.status)}`}>
                      {report.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-brand-light/60">
                    {new Date(report.date).toLocaleDateString()}
                  </td>

                  {isOfficer && (
                    <td className="px-6 py-4 text-right space-x-3">
                      <button
                        className="text-brand-light/60 hover:text-brand-cyan p-1 transition-transform hover:-translate-y-0.5"
                        title="Edit FIR (coming soon)"
                      >
                        <PencilIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(report.id)}
                        className="text-brand-light/60 hover:text-red-400 p-1 transition-transform hover:-translate-y-0.5"
                        title="Delete FIR"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredReports.length === 0 && (
          <div className="text-center py-10">
            <p className="text-brand-light/60">No reports found for the current filters.</p>
          </div>
        )}
      </div>

      {isModalOpen && isOfficer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="bg-brand-dark/90 border border-white/10 rounded-2xl w-full max-w-2xl p-6 sm:p-8 relative overflow-hidden">
            <button
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}
              className="absolute top-4 right-4 text-brand-light/60 hover:text-white"
              aria-label="Close modal"
            >
              ×
            </button>
            <h3 className="text-2xl font-heading text-white mb-2">Log a New FIR</h3>
            <p className="text-brand-light/70 mb-6">
              Capture incident intelligence and sync it instantly with the command feed.
            </p>
            {formError && (
              <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {formError}
              </div>
            )}
            <form className="space-y-4" onSubmit={handleCreateReport}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm text-brand-light/70 mb-1">Complainant Name *</label>
                  <input
                    type="text"
                    value={formValues.complainantName}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, complainantName: e.target.value }))
                    }
                    className="w-full rounded-lg border border-white/10 bg-brand-blue/40 px-3 py-2 text-white focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/40"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-brand-light/70 mb-1">Police Station *</label>
                  <input
                    type="text"
                    value={formValues.stationName}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, stationName: e.target.value }))
                    }
                    className="w-full rounded-lg border border-white/10 bg-brand-blue/40 px-3 py-2 text-white focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/40"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm text-brand-light/70 mb-1">Incident Date *</label>
                  <input
                    type="date"
                    value={formValues.date}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="w-full rounded-lg border border-white/10 bg-brand-blue/40 px-3 py-2 text-white focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/40"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-brand-light/70 mb-1">Status</label>
                  <select
                    value={formValues.status}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, status: e.target.value as FirReport['status'] }))
                    }
                    className="w-full rounded-lg border border-white/10 bg-brand-blue/40 px-3 py-2 text-white focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/40"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Under Investigation">Under Investigation</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-brand-light/70 mb-1">Sections Applied</label>
                <input
                  type="text"
                  value={formValues.sectionsApplied}
                  onChange={(e) =>
                    setFormValues((prev) => ({ ...prev, sectionsApplied: e.target.value }))
                  }
                  placeholder="IPC 379, IPC 420"
                  className="w-full rounded-lg border border-white/10 bg-brand-blue/40 px-3 py-2 text-white focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/40"
                />
              </div>

              <div>
                <label className="block text-sm text-brand-light/70 mb-1">Incident Description *</label>
                <textarea
                  rows={4}
                  value={formValues.incidentDescription}
                  onChange={(e) =>
                    setFormValues((prev) => ({ ...prev, incidentDescription: e.target.value }))
                  }
                  className="w-full rounded-lg border border-white/10 bg-brand-blue/40 px-3 py-2 text-white focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/40"
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    resetForm();
                  }}
                  className="px-4 py-2 rounded-lg border border-white/20 text-brand-light/80 hover:text-white hover:border-brand-cyan/40 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-semibold transition-all duration-300 disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving...' : 'Create FIR'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default FirReports;
