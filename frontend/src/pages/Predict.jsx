import React, { useState } from 'react';
import { predictHotspot } from '../services/api';
import { ShieldCheck, ShieldAlert, Navigation2, CloudRain, Clock, AlertTriangle, Activity } from 'lucide-react';
import clsx from 'clsx';

const Predict = () => {
  const [formData, setFormData] = useState({
    lat: '',
    lng: '',
    weather: 'Clear',
    timeOfDay: 'Day',
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await predictHotspot(formData);
    if (res.success) {
      setResult(res.prediction);
    } else {
      alert("Prediction failed");
    }
    setLoading(false);
  };

  const getRiskColor = (prob) => {
    if (prob >= 75) return 'text-rose-500';
    if (prob >= 45) return 'text-amber-500';
    return 'text-emerald-500';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold text-slate-100">AI Risk Assessment</h1>
        <p className="text-slate-400 mt-2">Evaluate the probability and severity of accidents for a specific route</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 p-8 rounded-3xl shadow-xl shadow-black/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Navigation2 size={16} className="text-blue-400" /> Latitude
                </label>
                <input
                  type="number" step="any" required
                  value={formData.lat} onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
                  placeholder="34.0522"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Navigation2 size={16} className="text-blue-400" /> Longitude
                </label>
                <input
                  type="number" step="any" required
                  value={formData.lng} onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
                  placeholder="-118.243"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <CloudRain size={16} className="text-blue-400" /> Weather Condition
              </label>
              <select
                value={formData.weather} onChange={(e) => setFormData({ ...formData, weather: e.target.value })}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
              >
                <option>Clear</option>
                <option>Rain</option>
                <option>Snow</option>
                <option>Fog</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Clock size={16} className="text-blue-400" /> Time of Day
              </label>
              <select
                value={formData.timeOfDay} onChange={(e) => setFormData({ ...formData, timeOfDay: e.target.value })}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
              >
                <option>Morning</option>
                <option>Day</option>
                <option>Evening</option>
                <option>Night</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Run Predictor Model <Activity size={18} /></>
              )}
            </button>
          </form>
        </div>

        {/* Results Section */}
        <div className="bg-slate-800/30 backdrop-blur-md rounded-3xl border border-slate-700/30 p-8 flex flex-col items-center justify-center relative overflow-hidden">
          {/* subtle animated background element behind results */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>

          {result ? (
            <div className="w-full space-y-8 relative z-10 animate-in fade-in zoom-in duration-500">
              <div className="text-center">
                <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold mb-2">Calculated Risk Score</p>
                <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-4 border-slate-700 relative">
                  <div className={clsx("text-4xl font-black", getRiskColor(result.riskProbability))}>
                    {result.riskProbability}%
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700/50">
                  <p className="text-xs text-slate-400 font-medium mb-1">Predicted Severity</p>
                  <p className={clsx("text-lg font-bold flex items-center gap-2",
                    result.predictedSeverity === 'High' ? 'text-rose-400' :
                      result.predictedSeverity === 'Medium' ? 'text-amber-400' : 'text-emerald-400')}
                  >
                    {result.predictedSeverity === 'High' ? <ShieldAlert size={18} /> : <ShieldCheck size={18} />}
                    {result.predictedSeverity}
                  </p>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700/50">
                  <p className="text-xs text-slate-400 font-medium mb-1">Risk Factor</p>
                  <p className="text-lg font-bold text-slate-200">
                    {result.factors.weather} / {result.factors.timeOfDay}
                  </p>
                </div>
              </div>

              {result.alertMessage && (
                <div className={clsx(
                  "border p-4 rounded-xl flex items-start gap-3",
                  result.riskProbability >= 75 ? "bg-rose-500/10 border-rose-500/50 text-rose-300" : "bg-amber-500/10 border-amber-500/50 text-amber-300"
                )}>
                  <AlertTriangle className="shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="font-bold text-base mb-1">{result.alertMessage}</p>
                    <p className="text-sm opacity-90">{result.suggestion}</p>
                  </div>
                </div>
              )}

              {!result.alertMessage && result.suggestion && (
                <div className="bg-emerald-500/10 border border-emerald-500/50 text-emerald-300 p-4 rounded-xl flex items-start gap-3">
                  <ShieldCheck className="shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="font-bold text-base mb-1">Safe Route</p>
                    <p className="text-sm opacity-90">{result.suggestion}</p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center text-slate-500 z-10 space-y-4">
              <ShieldCheck size={48} className="mx-auto opacity-20" />
              <p>Enter parameters to run the predictive model.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Predict;
