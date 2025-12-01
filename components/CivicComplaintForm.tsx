import React, { useState } from 'react';
import { PhotoIcon, MapPinIcon, CheckCircleIcon } from './icons/Icons';
import { createCivicComplaint } from '../services/api';
import { CivicComplaint } from '../types';

const CivicComplaintForm: React.FC = () => {
  const [complaintType, setComplaintType] = useState('Pothole');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [isLocating, setIsLocating] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGetLocation = () => {
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation(`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
        setIsLocating(false);
      },
      (error) => {
        console.error("Error getting location", error);
        alert('Could not retrieve location. Please enter it manually.');
        setIsLocating(false);
      }
    );
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!description || !location || !contactNumber) {
      setError('Please fill out all required fields.');
      setLoading(false);
      return;
    }

    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(contactNumber)) {
      setError('Please enter a valid 10-digit contact number.');
      setLoading(false);
      return;
    }

    try {
      const result = await createCivicComplaint({
        complaintType,
        description,
        location,
        contactNumber,
        priority,
        status: "Submitted",
        image: photoPreview || null,
      });

      console.log('Complaint submitted successfully:', result);
      setSubmitted(true);

      // Reset form
      setComplaintType('Pothole');
      setDescription('');
      setLocation('');
      setContactNumber('');
      setPriority('Medium');
      setPhotoPreview(null);

    } catch (err: any) {
      console.error('Submission error:', err);
      const errorMessage = err?.response?.data?.detail || err?.message || "Something went wrong while submitting. Please check if the backend server is running and try again.";
      setError(errorMessage);
    }

    setLoading(false);
  };

  const resetForm = () => {
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="bg-glass backdrop-blur-xl p-8 rounded-xl border border-white/10 text-center flex flex-col items-center">
        <CheckCircleIcon className="h-16 w-16 text-brand-cyan mb-4" />
        <h2 className="text-3xl font-bold text-white mb-4">Complaint Submitted!</h2>
        <p className="text-brand-light/80 max-w-md">
          Thank you for your report. Your complaint has been registered and will appear in the “View Reports” section.
        </p>
        <button
          onClick={resetForm}
          className="mt-6 px-6 py-2 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-glow-cyan"
        >
          Submit Another Complaint
        </button>
      </div>
    );
  }

  return (
    <div className="bg-glass backdrop-blur-xl p-6 sm:p-8 rounded-xl border border-white/10 max-w-2xl mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold mb-2 font-heading tracking-wider text-animated-gradient">
        Report a Civic Issue
      </h2>
      <p className="text-brand-light/70 mb-6">
        Help improve your community by reporting issues like potholes, broken streetlights, etc.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Complaint Type */}
        <div>
          <label className="block text-sm font-medium text-brand-light/80">
            Type of Complaint
          </label>
          <select
            value={complaintType}
            onChange={(e) => setComplaintType(e.target.value)}
            className="mt-1 block w-full pl-3 pr-10 py-2 rounded-md bg-brand-blue/50 text-brand-light"
          >
            <option>Pothole</option>
            <option>Broken Streetlight</option>
            <option>Waste Management</option>
            <option>Water Leakage</option>
            <option>Other</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-brand-light/80">
            Description <span className="text-red-400">*</span>
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full rounded-md bg-brand-blue/50 text-brand-light"
          />
        </div>

        {/* Contact */}
        <div>
          <label className="block text-sm font-medium text-brand-light/80">
            Contact Number <span className="text-red-400">*</span>
          </label>
          <input
            type="tel"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            className="mt-1 block w-full rounded-md bg-brand-blue/50 text-brand-light"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-brand-light/80">
            Location <span className="text-red-400">*</span>
          </label>
          <div className="mt-1 flex">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="flex-1 block w-full px-3 py-2 rounded-l-md bg-brand-blue/50 text-brand-light"
            />
            <button
              type="button"
              onClick={handleGetLocation}
              disabled={isLocating}
              className="px-4 py-2 bg-brand-blue/70 rounded-r-md"
            >
              <MapPinIcon className="h-5 w-5 text-brand-light/50" />
            </button>
          </div>
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-medium text-brand-light/80">
            Priority Level
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as any)}
            className="mt-1 block w-full pl-3 pr-10 py-2 rounded-md bg-brand-blue/50 text-brand-light"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-medium text-brand-light/80">
            Upload Photo (Optional)
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-white/20 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              {photoPreview ? (
                <img src={photoPreview} className="mx-auto h-32 rounded-md" />
              ) : (
                <PhotoIcon className="mx-auto h-12 w-12 text-brand-light/40" />
              )}
              <label className="cursor-pointer text-brand-cyan">
                <span>Upload a file</span>
                <input
                  type="file"
                  className="sr-only"
                  accept="image/*"
                  onChange={handlePhotoChange}
                />
              </label>
            </div>
          </div>
        </div>

        {error && <p className="text-red-400 text-center">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-semibold rounded-md hover:scale-105 transition-all"
        >
          {loading ? "Submitting..." : "Submit Complaint"}
        </button>
      </form>
    </div>
  );
};

export default CivicComplaintForm;
