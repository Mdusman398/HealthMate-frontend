import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { uploadReport } from "../services/fileService";

export default function UploadReport() {
  const navigate  = useNavigate();
  const fileRef   = useRef();
  const [file,     setFile]     = useState(null);
  const [drag,     setDrag]     = useState(false);
  const [form,     setForm]     = useState({ reportType: "", reportDate: "" });
  const [loading,  setLoading]  = useState(false);
  const [progress, setProgress] = useState(0);
  const [success,  setSuccess]  = useState(false);
  const [error,    setError]    = useState("");

  const onFile = (f) => {
    if (!f) return;
    if (!["application/pdf", "image/jpeg", "image/png"].includes(f.type)) {
      setError("Only PDF, JPG or PNG files are allowed.");
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      setError("File size must be under 10MB.");
      return;
    }
    setFile(f);
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!file) { setError("Please select a file first."); return; }
    setLoading(true);
    setProgress(0);

    const iv = setInterval(() => setProgress((p) => (p < 85 ? p + 10 : p)), 250);

    const fd = new FormData();
    fd.append("file", file);
    fd.append("reportType", form.reportType);
    fd.append("reportDate", form.reportDate);

    try {
      const res = await uploadReport(fd);
      clearInterval(iv);
      setProgress(100);
      setSuccess(true);

     
      const fileId = res.data?.fileId || res.data?.file?._id;
      setTimeout(() => {
        if (fileId) navigate(`/reports/${fileId}`);
        else navigate("/reports");
      }, 1200);
    } catch (err) {
      clearInterval(iv);
      setError(err.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Upload Report</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Upload a medical report — AI will analyze it and explain it in simple language
          </p>
        </div>

        {success ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-12 text-center">
            <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="font-bold text-emerald-700 text-lg">Upload Successful!</p>
            <p className="text-sm text-emerald-500 mt-1">Redirecting to your report...</p>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">

            {/* Drop zone */}
            {!file ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => { e.preventDefault(); setDrag(false); onFile(e.dataTransfer.files[0]); }}
                onClick={() => fileRef.current.click()}
                className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all
                  ${drag ? "border-brand-400 bg-brand-50" : "border-slate-200 hover:border-brand-300 hover:bg-slate-50"}`}
              >
                <div className="w-11 h-11 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-slate-700 mb-1">Drag & drop your file here</p>
                <p className="text-xs text-slate-400 mb-4">or click to browse</p>
                <span className="px-4 py-2 bg-brand-600 text-white text-xs font-semibold rounded-lg">Choose File</span>
                <p className="text-xs text-slate-300 mt-3">PDF, JPG, PNG — max 10MB</p>
                <input
                  ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden" onChange={(e) => onFile(e.target.files[0])}
                />
              </div>
            ) : (
              <div className="flex items-center gap-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-700 truncate">{file.name}</p>
                  <p className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button onClick={() => setFile(null)} className="text-slate-400 hover:text-red-500 transition-colors p-1">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}

            <form onSubmit={submit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Report Type</label>
                  <select
                    value={form.reportType} onChange={(e) => setForm({ ...form, reportType: e.target.value })} required
                    className="w-full border border-slate-300 rounded-xl px-3 py-3 text-sm text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 bg-white"
                  >
                    <option value="">Select report type...</option>
                    {["Blood Test","Urine Test","X-Ray","MRI","CT Scan","ECG","Ultrasound","Thyroid Test","Liver Function","Kidney Function","Lipid Profile","Diabetes Test","Other"].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Report Date</label>
                  <input
                    type="date" value={form.reportDate} onChange={(e) => setForm({ ...form, reportDate: e.target.value })} required
                    className="w-full border border-slate-300 rounded-xl px-3 py-3 text-sm text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
              </div>

              {loading && (
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                    <span>Uploading...</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-500 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {error}
                </div>
              )}

              <button type="submit" disabled={loading}
                className="w-full py-3 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
                {loading ? (
                  <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Uploading...</>
                ) : "Upload Report"}
              </button>
            </form>
          </div>
        )}
      </div>
    </Layout>
  );
}