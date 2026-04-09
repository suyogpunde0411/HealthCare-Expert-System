import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, MapPin, Zap, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-primary font-medium text-sm mb-6 border border-blue-100">
              <Zap className="h-4 w-4 mr-2" />
              Smarter Healthcare Decisions
            </motion.div>
            <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-extrabold text-textPrimary tracking-tight mb-6">
              AI-Powered <span className="text-primary">Healthcare</span> Assistant
            </motion.h1>
            <motion.p variants={itemVariants} className="text-xl text-textSecondary mb-10">
              Get instant, reliable AI symptom analysis and find the best nearby hospitals equipped to treat your specific needs.
            </motion.p>
            <motion.div variants={itemVariants}>
              <Link 
                to="/diagnose" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-full text-white bg-primary hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
              >
                Start Free Diagnosis
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-textPrimary">Comprehensive Healthcare Solutions</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Activity, title: 'Disease Prediction', desc: 'Advanced AI accurately maps symptoms to probable conditions', color: 'text-blue-500', bg: 'bg-blue-50' },
              { icon: MapPin, title: 'Smart Hospital Finder', desc: 'Locates nearest hospitals with the required specialization', color: 'text-green-500', bg: 'bg-green-50' },
              { icon: Zap, title: 'Fast & Reliable', desc: 'Instant results backed by extensive medical data matrices', color: 'text-yellow-500', bg: 'bg-yellow-50' }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-card rounded-2xl p-8 border border-gray-100 shadow-soft"
              >
                <div className={`w-14 h-14 rounded-xl ${feature.bg} flex items-center justify-center mb-6`}>
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-textPrimary mb-3">{feature.title}</h3>
                <p className="text-textSecondary leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-textPrimary mb-4">How It Works</h2>
            <p className="text-textSecondary">Three simple steps to better health understanding</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12 relative">
              {/* Connection Line */}
              <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gray-200" />
              
              {[
                { step: '01', title: 'Enter Symptoms', desc: 'Select what you are experiencing' },
                { step: '02', title: 'AI Analyzes', desc: 'Our engine computes probabilities' },
                { step: '03', title: 'Get Results', desc: 'View conditions & nearest hospitals' }
              ].map((item, i) => (
                <div key={i} className="relative z-10 text-center">
                  <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center shadow-soft border-4 border-background mb-6">
                    <span className="text-2xl font-bold text-primary">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-textPrimary mb-3">{item.title}</h3>
                  <p className="text-textSecondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
