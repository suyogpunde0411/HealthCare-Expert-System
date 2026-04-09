import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowLeft, Check, Loader2 } from 'lucide-react';
import axios from 'axios';

const SYMPTOMS_LIST = [
  'fever', 'cough', 'headache', 'fatigue', 'nausea', 'dizziness', 'sore throat'
];

const LOCATIONS = [
  'Shivajinagar', 'Camp', 'Aundh', 'Kothrud', 'Baner'
];

export default function DiagnosisPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [severity, setSeverity] = useState('Medium');

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };
  
  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const toggleSymptom = (s) => {
    if (selectedSymptoms.includes(s)) {
      setSelectedSymptoms(selectedSymptoms.filter(i => i !== s));
    } else {
      setSelectedSymptoms([...selectedSymptoms, s]);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/api/diagnose', {
        symptoms: selectedSymptoms,
        location: selectedLocation,
        severity: severity.toLowerCase()
      });
      
      navigate('/results', { state: { results: response.data } });
    } catch (error) {
      console.error("Error analyzing symptoms", error);
      // fallback mock behavior if API isn't running yet for UI testing
      setTimeout(() => {
        navigate('/results', { state: { mock: true, payload: {symptoms: selectedSymptoms, location: selectedLocation} } });
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  const isStepValid = () => {
    if (step === 1) return selectedSymptoms.length > 0;
    if (step === 2) return selectedLocation !== '';
    return true;
  };

  const renderStepContent = () => {
    switch(step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-bold mb-6 text-textPrimary">What are your symptoms?</h2>
            <div className="flex flex-wrap gap-3 mb-8">
              {SYMPTOMS_LIST.map(s => (
                <button
                  key={s}
                  onClick={() => toggleSymptom(s)}
                  className={`px-4 py-3 rounded-xl border font-medium transition-all duration-200 ${
                    selectedSymptoms.includes(s) 
                    ? 'bg-blue-50 border-primary text-primary shadow-sm' 
                    : 'bg-white border-gray-200 text-textSecondary hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                    {selectedSymptoms.includes(s) && <Check className="w-4 h-4 ml-2" />}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-bold mb-6 text-textPrimary">Where are you located in Pune?</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {LOCATIONS.map(loc => (
                <button
                  key={loc}
                  onClick={() => setSelectedLocation(loc)}
                  className={`p-4 rounded-xl border text-center font-medium transition-all ${
                    selectedLocation === loc
                    ? 'bg-green-50 border-secondary text-secondary shadow-sm'
                    : 'bg-white border-gray-200 text-textSecondary hover:border-gray-300'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-bold mb-6 text-textPrimary">How severe are your symptoms?</h2>
            
            <div className="flex justify-between mt-12 mb-4 px-2">
              <span className={`font-medium ${severity === 'Low' ? 'text-green-500' : 'text-gray-400'}`}>Low</span>
              <span className={`font-medium ${severity === 'Medium' ? 'text-yellow-500' : 'text-gray-400'}`}>Medium</span>
              <span className={`font-medium ${severity === 'High' ? 'text-accent' : 'text-gray-400'}`}>High</span>
            </div>
            
            <input 
              type="range" 
              min="1" max="3" step="1"
              value={severity === 'Low' ? 1 : severity === 'Medium' ? 2 : 3}
              onChange={(e) => {
                const val = e.target.value;
                setSeverity(val === '1' ? 'Low' : val === '2' ? 'Medium' : 'High');
              }}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <h2 className="text-2xl font-bold mb-6 text-textPrimary text-center">Review & Analyze</h2>
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-8 max-w-md mx-auto">
              <div className="mb-4">
                <p className="text-sm text-textSecondary mb-1">Symptoms Selected</p>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map(s => (
                    <span key={s} className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-sm font-medium">{s}</span>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <p className="text-sm text-textSecondary mb-1">Location</p>
                <p className="font-medium">{selectedLocation}</p>
              </div>
              <div>
                <p className="text-sm text-textSecondary mb-1">Severity</p>
                <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                  severity === 'Low' ? 'bg-green-100 text-green-700' :
                  severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                }`}>
                  {severity}
                </span>
              </div>
            </div>
            
            <div className="text-center">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 hover:shadow-xl transition-all disabled:opacity-70 flex items-center justify-center mx-auto min-w-[240px]"
              >
                {loading ? (
                  <><Loader2 className="animate-spin mr-2 h-5 w-5" /> Analyzing...</>
                ) : (
                  <>Generate Results <ChevronRight className="ml-2 h-5 w-5" /></>
                )}
              </button>
            </div>
          </motion.div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-background flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto w-full">
        
        {/* Stepper Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center relative">
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-200 -z-10" />
            {[1, 2, 3, 4].map(i => (
              <div key={i} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                step === i ? 'bg-primary text-white ring-4 ring-blue-100' : 
                step > i ? 'bg-secondary text-white' : 'bg-white border-2 border-gray-200 text-gray-400'
              }`}>
                {step > i ? <Check className="w-5 h-5" /> : i}
              </div>
            ))}
          </div>
        </div>

        {/* Card Content */}
        <div className="bg-card shadow-soft rounded-3xl p-8 md:p-12 border border-gray-100 min-h-[400px] flex flex-col">
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {renderStepContent()}
            </AnimatePresence>
          </div>
          
          {/* Footer Controls */}
          {step < 4 && (
            <div className="flex justify-between mt-12 pt-6 border-t border-gray-50">
              <button
                onClick={handlePrev}
                disabled={step === 1}
                className={`flex items-center px-6 py-3 rounded-full font-medium transition-colors ${
                  step === 1 ? 'opacity-50 cursor-not-allowed text-gray-400' : 'text-textSecondary hover:bg-gray-50'
                }`}
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </button>
              
              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className={`flex items-center px-8 py-3 rounded-full font-medium transition-all ${
                  isStepValid() 
                  ? 'bg-primary text-white hover:bg-blue-700 hover:shadow-md' 
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Next <ChevronRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
