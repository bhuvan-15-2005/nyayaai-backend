import React, { useState, useMemo, useEffect } from 'react';
import { CivicComplaint } from '../types';
import { getCivicComplaints, updateCivicComplaint } from '../services/api';
import { MagnifyingGlassIcon, DocumentTextIcon } from './icons/Icons';

const ViewReports: React.FC<{ isOfficer: boolean }> = ({ isOfficer }) => {
  const [reports, setReports] = useState<CivicComplaint[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingStatusChange, setPendingStatusChange] =
    useState<{ id: number; newStatus: CivicComplaint['status'] } | null>(null);

  useEffect(() => {
    const loadComplaints = async () => {
      try {
        console.log('📥 Loading civic complaints from backend...');
        const data = await getCivicComplaints();
        setReports(data);
        console.log(`✅ Loaded ${data.length} civic complaints:`, data);
      } catch (err) {
        console.error("❌ Error loading complaints:", err);
        alert('Failed to load civic complaints. Please check if the backend server is running on http://127.0.0.1:8000');
      }
    };
    loadComplaints();
  }, []);

  const filteredReports = useMemo(() => {
    return reports.filter(report =>
      report.complaintType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [reports, searchTerm]);

  const getStatusClass = (status: CivicComplaint['status']) => {
    switch (status) {
      case 'Submitted': return 'bg-amber-400/20 text-amber-300';
      case 'In Progress': return 'bg-cyan-400/20 text-cyan-300';
      case 'Resolved': return 'bg-green-400/20 text-green-300';
      default: return 'bg-slate-400/20 text-slate-300';
    }
  };

  const getSelectStatusClass = (status: CivicComplaint['status']) => {
    switch (status) {
      case 'Submitted': return 'bg-amber-400/20 text-amber-300 border-amber-400/30 focus:ring-amber-400';
      case 'In Progress': return 'bg-cyan-400/20 text-cyan-300 border-cyan-400/30 focus:ring-cyan-400';
      case 'Resolved': return 'bg-green-400/20 text-green-300 border-green-400/30 focus:ring-green-400';
      default: return 'bg-slate-400/20 text-slate-300 border-slate-400/30 focus:ring-slate-400';
    }
  };

  const getPriorityClass = (priority: CivicComplaint['priority']) => {
    switch (priority) {
      case 'High': return 'text-red-400 font-semibold';
      case 'Medium': return 'text-amber-400 font-semibold';
      case 'Low': return 'text-green-400 font-semibold';
      default: return 'text-slate-400';
    }
  };

  // When officer selects a new status
  const initiateStatusChange = (id: number, newStatus: CivicComplaint['status']) => {
    setPendingStatusChange({ id, newStatus });
    setShowConfirmModal(true);
  };

  // Confirm and update status using backend
  const confirmStatusChange = async () => {
    if (pendingStatusChange) {
      const { id, newStatus } = pendingStatusChange;

      try {
        const updated = await updateCivicComplaint(id, { status: newStatus });
        setReports((prev) =>
          prev.map((report) => (report.id === id ? updated : report))
        );
      } catch (err) {
        console.error("Error updating complaint:", err);
      }
    }

    setShowConfirmModal(false);
    setPendingStatusChange(null);
  };

  const cancelStatusChange = () => {
    setShowConfirmModal(false);
    setPendingStatusChange(null);
  };

  return (
    <>
      <div className="bg-glass backdrop-blur-xl p-6 sm:p-8 rounded-xl border border-white/10">
        <div className="sm:flex sm:items-center sm:justify-between mb-6">
          <div className="flex items-center">
            <DocumentTextIcon className="h-8 w-8 text-brand-cyan" />
            <div className="ml-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-heading tracking-wider text-animated-gradient">
                Civic Issue Reports
              </h2>
              <p className="mt-1 text-brand-light/70">View and manage all submitted civic complaints.</p>
            </div>
          </div>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-brand-light/40" />
          </div>
          <input
            type="text"
            placeholder="Search by type, location, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-brand-blue/30">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-brand-light/70 uppercase tracking-wider">
                  Complaint Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brand-light/70 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brand-light/70 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brand-light/70 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brand-light/70 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="bg-transparent divide-y divide-white/10">
              {filteredReports.map(report => (
                <tr key={report.id} className="hover:bg-brand-blue/20 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-white">{report.complaintType}</div>
                    <div className="text-sm text-brand-light/60 truncate max-w-xs">{report.description}</div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-light/60">
                    {report.location}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getPriorityClass(report.priority)}>
                      {report.priority}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-light/60">
                    {new Date(report.createdAt).toLocaleString()}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    {isOfficer ? (
                      <select
                        value={report.status}
                        onChange={(e) =>
                          initiateStatusChange(
                            report.id,
                            e.target.value as CivicComplaint['status']
                          )
                        }
                        className={`text-xs leading-5 font-semibold rounded-full border focus:ring-2 focus:outline-none appearance-none bg-no-repeat bg-right pr-6 cursor-pointer ${getSelectStatusClass(report.status)}`}
                      >
                        <option className="bg-brand-dark" value="Submitted">
                          Submitted
                        </option>
                        <option className="bg-brand-dark" value="In Progress">
                          In Progress
                        </option>
                        <option className="bg-brand-dark" value="Resolved">
                          Resolved
                        </option>
                      </select>
                    ) : (
                      <span
                        className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(
                          report.status
                        )}`}
                      >
                        {report.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredReports.length === 0 && (
          <div className="text-center py-10">
            <p className="text-brand-light/60">No reports found.</p>
          </div>
        )}
      </div>

      {/* Confirm Modal */}
      {showConfirmModal && pendingStatusChange && (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4">
          <div className="bg-glass backdrop-blur-xl rounded-lg shadow-xl p-6 w-full max-w-md border border-white/20">
            <h3 className="text-lg font-bold text-white">Confirm Status Change</h3>
            <p className="mt-2 text-sm text-brand-light/70">
              Are you sure you want to change the status of this report to "{pendingStatusChange.newStatus}"?
            </p>

            <div className="mt-6 flex justify-end space-x-4">
              <button
                onClick={cancelStatusChange}
                className="px-4 py-2 bg-brand-blue/50 text-brand-light rounded-md hover:bg-brand-blue"
              >
                Cancel
              </button>
              <button
                onClick={confirmStatusChange}
                className="px-4 py-2 bg-brand-cyan text-white rounded-md hover:bg-brand-cyan/80"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ViewReports;
