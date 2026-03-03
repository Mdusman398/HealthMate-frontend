import api from "../API/axiosInstance";

export const addVital = (data) => api.post("/vitals/add", data);
export const getVitals = () => api.get("/vitals/list");
export const deleteVital = (id) => api.delete(`/vitals/${id}`);