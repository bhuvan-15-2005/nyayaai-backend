import axios from "axios";
import { CivicComplaint, FirReport } from "../types";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

// Add request interceptor for logging
API.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`, config.data);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for logging and error handling
API.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    return Promise.reject(error);
  }
);

type FirReportDto = {
  id: number;
  complainant_name: string;
  incident_description: string;
  date: string;
  station_name: string;
  sections_applied: string;
  status: FirReport["status"];
};

type CivicComplaintDto = {
  id: number;
  complaint_type: string;
  description: string;
  location: string;
  contact_number: string;
  priority: CivicComplaint["priority"];
  status: CivicComplaint["status"];
  created_at: string;
  image?: string | null;
};

const toFirReport = (dto: FirReportDto): FirReport => ({
  id: dto.id,
  complainantName: dto.complainant_name,
  incidentDescription: dto.incident_description,
  date: dto.date,
  stationName: dto.station_name,
  sectionsApplied: dto.sections_applied,
  status: dto.status,
});

const toCivicComplaint = (dto: CivicComplaintDto): CivicComplaint => ({
  id: dto.id,
  complaintType: dto.complaint_type,
  description: dto.description,
  location: dto.location,
  contactNumber: dto.contact_number,
  priority: dto.priority,
  status: dto.status,
  createdAt: dto.created_at,
  image: dto.image ?? undefined,
});

export interface CreateFirReportPayload {
  complainantName: string;
  incidentDescription: string;
  date: string;
  stationName: string;
  sectionsApplied?: string;
  status?: FirReport["status"];
}

export const getFIRReports = async (): Promise<FirReport[]> => {
  const res = await API.get<FirReportDto[]>("fir-reports/");
  return res.data.map(toFirReport);
};

export const createFIRReport = async (
  data: CreateFirReportPayload
): Promise<FirReport> => {
  const res = await API.post<FirReportDto>("fir-reports/", {
    complainant_name: data.complainantName,
    incident_description: data.incidentDescription,
    date: data.date,
    station_name: data.stationName,
    sections_applied: data.sectionsApplied ?? "",
    status: data.status ?? "Pending",
  });
  return toFirReport(res.data);
};

export const deleteFIRReport = (id: number) => API.delete(`fir-reports/${id}/`);

export interface CreateCivicComplaintPayload {
  complaintType: string;
  description: string;
  location: string;
  contactNumber: string;
  priority: CivicComplaint["priority"];
  status?: CivicComplaint["status"];
  image?: string | null;
}

export interface UpdateCivicComplaintPayload {
  status?: CivicComplaint["status"];
  priority?: CivicComplaint["priority"];
}

const civicPayloadToDto = (payload: Partial<CreateCivicComplaintPayload>) => ({
  ...(payload.complaintType !== undefined && {
    complaint_type: payload.complaintType,
  }),
  ...(payload.description !== undefined && { description: payload.description }),
  ...(payload.location !== undefined && { location: payload.location }),
  ...(payload.contactNumber !== undefined && {
    contact_number: payload.contactNumber,
  }),
  ...(payload.priority !== undefined && { priority: payload.priority }),
  ...(payload.status !== undefined && { status: payload.status }),
  ...(payload.image !== undefined && { image: payload.image }),
});

export const getCivicComplaints = async (): Promise<CivicComplaint[]> => {
  const res = await API.get<CivicComplaintDto[]>("civic-complaints/");
  return res.data.map(toCivicComplaint);
};

export const createCivicComplaint = async (
  data: CreateCivicComplaintPayload
): Promise<CivicComplaint> => {
  const res = await API.post<CivicComplaintDto>(
    "civic-complaints/",
    civicPayloadToDto(data)
  );
  return toCivicComplaint(res.data);
};

export const updateCivicComplaint = async (
  id: number,
  updates: UpdateCivicComplaintPayload
): Promise<CivicComplaint> => {
  const res = await API.patch<CivicComplaintDto>(
    `civic-complaints/${id}/`,
    civicPayloadToDto(updates)
  );
  return toCivicComplaint(res.data);
};
