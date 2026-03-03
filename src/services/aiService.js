import api from "../API/axiosInstance";

export const analyzeReport  = (fileId) => api.post(`/ai/analyze-report/${fileId}`);
export const getInsight     = (fileId) => api.get(`/ai/insight/${fileId}`);
export const getReportHistory = ()     => api.get("/ai/report-history");

export const analyzeVitals  = (vitalId) => api.post(`/ai/analyze-vitals/${vitalId}`);
export const getVitalHistory = ()       => api.get("/ai/vital-history");

export const healthChat     = (message) => api.post("/ai/chat", { message });

export const getDashboard   = ()        => api.get("/ai/dashboard");