import { useLocation, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Hospital, MapPin, Pill, Activity, ArrowLeft } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  if (!location.state) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4 text-textSecondary">No diagnosis data found.</p>
          <button onClick={() => navigate('/diagnose')} className="text-primary hover:underline">Return to Diagnosis</button>
        </div>
      </div>
    );
  }

  const { results, mock, payload } = location.state;
  
  // Fake data if API failed or not connected
  const data = mock ? {
    diseases: [
      { name: "Viral Infection", confidence: 0.85, severity: "Medium" },
      { name: "Common Cold", confidence: 0.60, severity: "Low" }
    ],
    treatments: ["Rest", "Hydration", "Paracetamol", "Warm fluids"],
    nearestHospitals: [
      { name: "Sassoon General Hospital", distance: 2.4, specialization: "General", emergency_available: true },
      { name: "Ruby Hall Clinic", distance: 4.1, specialization: "Multi-Specialty", emergency_available: true }
    ]
  } : results;

  const chartData = data.diseases.map(d => ({
    name: d.name,
    confidence: Math.round(d.confidence * 100),
    severity: d.severity
  }));

  const getSeverityColor = (sev) => {
    if (sev === 'High') return 'bg-red-100 text-accent border-red-200';
    if (sev === 'Medium') return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-green-100 text-secondary border-green-200';
  };

  const getCharColor = (sev) => {
    if (sev === 'High') return '#EF4444';
    if (sev === 'Medium') return '#F59E0B';
    return '#10B981';
  }

  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-textPrimary">Diagnosis Results</h1>
            <p className="text-textSecondary mt-1">Based on your provided symptoms and location</p>
          </div>
          <Link to="/diagnose" className="flex items-center text-textSecondary hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" /> Start Over
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column: Predictions & Treatments */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Predictions Cards */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl shadow-soft border border-gray-100 p-8">
              <h2 className="text-xl font-bold text-textPrimary flex items-center mb-6">
                <Activity className="w-6 h-6 mr-3 text-primary" /> Potential Conditions
              </h2>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {data.diseases.map((d, i) => (
                  <div key={i} className={`p-5 rounded-xl border ${i === 0 ? 'border-primary/30 ring-1 ring-primary/20 bg-blue-50/30' : 'border-gray-100 bg-white'}`}>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-bold text-lg text-textPrimary capitalize">{d.name}</h3>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${getSeverityColor(d.severity)}`}>
                        {d.severity}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-sm text-textSecondary">Confidence Match</span>
                      <span className="font-bold text-lg">{Math.round(d.confidence * 100)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Confidence Graph */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-2xl shadow-soft border border-gray-100 p-8 h-[350px]">
               <h2 className="text-xl font-bold text-textPrimary mb-6">Confidence Visualization</h2>
               <ResponsiveContainer width="100%" height="80%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#4B5563', fontWeight: 500}} width={120} />
                  <Tooltip 
                    cursor={{fill: '#F3F4F6'}}
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                  />
                  <Bar dataKey="confidence" radius={[0, 6, 6, 0]} barSize={24}>
                     {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getCharColor(entry.severity)} />
                      ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Recommended Treatments */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-2xl shadow-soft border border-gray-100 p-8">
              <h2 className="text-xl font-bold text-textPrimary flex items-center mb-6">
                <Pill className="w-6 h-6 mr-3 text-secondary" /> Recommended Actions
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {data.treatments.map((t, i) => (
                  <div key={i} className="flex items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <CheckCircle className="w-5 h-5 text-secondary mr-3 flex-shrink-0" />
                    <span className="font-medium text-textPrimary">{t}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hospitals */}
          <div className="space-y-6">
             <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-card rounded-2xl shadow-soft border border-gray-100 p-8 sticky top-24">
               <h2 className="text-xl font-bold text-textPrimary flex items-center mb-6">
                <Hospital className="w-6 h-6 mr-3 text-primary" /> Recommended Hospitals
              </h2>
              <p className="text-sm text-textSecondary mb-6">Nearest facilities to your location</p>
              
              <div className="space-y-4">
                {data.nearestHospitals.map((h, i) => (
                  <div key={i} className={`p-4 rounded-xl border ${i === 0 ? 'border-primary/40 shadow-md bg-white' : 'border-gray-100 bg-gray-50' } transition-all hover:-translate-y-1 hover:shadow-lg relative overflow-hidden`}>
                    {i === 0 && <div className="absolute top-0 left-0 w-1 h-full bg-primary" />}
                    
                    <div className="flex justify-between items-start mb-2">
                       <h3 className="font-bold text-textPrimary">{h.name}</h3>
                       {h.emergency_available && (
                         <span className="text-[10px] font-bold bg-red-100 text-accent px-2 py-0.5 rounded flex items-center uppercase tracking-wider">
                           <AlertCircle className="w-3 h-3 mr-1" /> ER
                         </span>
                       )}
                    </div>
                    
                    <div className="flex items-center text-sm text-textSecondary mb-3">
                      <MapPin className="w-4 h-4 mr-1" /> {h.distance} km away
                    </div>
                    
                    <span className="inline-block bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-md font-medium border border-blue-100">
                      {h.specialization}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
