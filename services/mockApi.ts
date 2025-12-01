
import { FirReport, CivicComplaint } from '../types';

const mockFirReports: FirReport[] = [
  {
    id: 1,
    complainantName: 'Aarav Sharma',
    incidentDescription: 'Mobile phone snatched near Connaught Place.',
    date: '2023-10-25',
    stationName: 'Connaught Place PS',
    sectionsApplied: 'IPC 379',
    status: 'Under Investigation',
  },
  {
    id: 2,
    complainantName: 'Priya Singh',
    incidentDescription: 'Online fraud involving a fake job offer.',
    date: '2023-10-22',
    stationName: 'Cyber Crime Cell',
    sectionsApplied: 'IPC 420, IT Act 66D',
    status: 'Pending',
  },
  {
    id: 3,
    complainantName: 'Rohan Gupta',
    incidentDescription: 'Car window broken and laptop stolen from vehicle.',
    date: '2023-09-15',
    stationName: 'Malviya Nagar PS',
    sectionsApplied: 'IPC 379, IPC 427',
    status: 'Resolved',
  },
  {
    id: 4,
    complainantName: 'Anika Desai',
    incidentDescription: 'Noise complaint against neighbor for loud music late at night.',
    date: '2023-10-28',
    stationName: 'Hauz Khas PS',
    sectionsApplied: 'IPC 268',
    status: 'Closed',
  },
   {
    id: 5,
    complainantName: 'Vikram Rathore',
    incidentDescription: 'Wallet containing cash and cards was pickpocketed on a city bus.',
    date: '2023-11-01',
    stationName: 'Kalkaji PS',
    sectionsApplied: 'IPC 379',
    status: 'Pending',
  },
   {
    id: 6,
    complainantName: 'Sunita Verma',
    incidentDescription: 'Harassment and threats received over social media.',
    date: '2023-10-18',
    stationName: 'Cyber Crime Cell',
    sectionsApplied: 'IPC 506, IPC 509',
    status: 'Under Investigation',
  }
];

const mockCivicComplaints: CivicComplaint[] = [
    {
        id: 1,
        complaintType: 'Pothole',
        description: 'Large pothole on the main road near the city park entrance. Causing traffic issues.',
        location: '28.6139, 77.2090',
        contactNumber: '9876543210',
        priority: 'High',
        createdAt: '2023-11-05',
        status: 'Submitted',
    },
    {
        id: 2,
        complaintType: 'Broken Streetlight',
        description: 'Streetlight on corner of 5th and Elm is flickering and often goes out completely.',
        location: '12th Street, Sector 15',
        contactNumber: '9123456789',
        priority: 'Medium',
        createdAt: '2023-11-02',
        status: 'In Progress',
    },
    {
        id: 3,
        complaintType: 'Waste Management',
        description: 'Garbage has not been collected in our neighborhood for over a week.',
        location: 'Gandhi Nagar, Lane 3',
        contactNumber: '9998887776',
        priority: 'High',
        createdAt: '2023-10-30',
        status: 'Resolved',
    },
];

let nextComplaintId = mockCivicComplaints.length + 1;

export const getMockCivicComplaints = (): CivicComplaint[] => {
    return [...mockCivicComplaints].sort((a, b) => b.id - a.id); // Return a copy, newest first
};

export const addCivicComplaint = (complaint: Omit<CivicComplaint, 'id' | 'createdAt' | 'status'>): void => {
    const newComplaint: CivicComplaint = {
        ...complaint,
        id: nextComplaintId++,
        createdAt: new Date().toISOString().split('T')[0], // YYYY-MM-DD
        status: 'Submitted',
    };
    mockCivicComplaints.push(newComplaint);
};


export const getMockFirReports = (): FirReport[] => {
  return mockFirReports;
};