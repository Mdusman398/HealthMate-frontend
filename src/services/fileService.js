import api from "../API/axiosInstance";

export const uploadReport = (formData) =>
  api.post("/files/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });