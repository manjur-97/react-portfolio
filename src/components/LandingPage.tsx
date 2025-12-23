import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Code2, Monitor, User } from 'lucide-react';
import MatrixRain from './MatrixRain';

type ViewType = 'landing' | 'technical-options' | 'general' | 'terminal' | 'vscode' | 'desktop';

interface LandingPageProps {
  onSelectView: (view: ViewType) => void;
}

const LandingPage = ({ onSelectView }: LandingPageProps) => {
  const [showTechnicalOptions, setShowTechnicalOptions] = useState(false);

  const technicalOptions = [
    {
      id: 'terminal',
      icon: Terminal,
      title: 'Linux Terminal',
      description: 'Navigate using commands like ls, cat, whoami',
      gradient: 'from-green-500 to-emerald-700',
    },
    {
      id: 'vscode',
      icon: Code2,
      title: 'VS Code Interface',
      description: 'Explore code-style portfolio with syntax highlighting',
      gradient: 'from-blue-500 to-indigo-700',
    },
    {
      id: 'desktop',
      icon: Monitor,
      title: 'Desktop Environment',
      description: 'Windows-like OS with folders and windows',
      gradient: 'from-cyan-500 to-blue-700',
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <MatrixRain />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {!showTechnicalOptions ? (
            <motion.div
              key="initial"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-2xl mx-auto"
            >
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <h1 className="text-4xl md:text-6xl font-mono font-bold text-matrix-text glow-green mb-4">
                  {'>'} Hello, Visitor_
                </h1>
                <p className="text-lg md:text-3xl text-green-400/80 font-mono mt-2">
                  Welcome to Manjur's Portfolio
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-12"
              >
                <p className="text-xl md:text-2xl text-green-300/90 font-mono mb-2">
                  Choose your experience:
                </p>
                <p className="text-green-300/90 font-mono text-xl">
                  Are you from a technical background?
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,255,0,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowTechnicalOptions(true)}
                  className="group relative px-8 py-4 bg-green-500/10 border-2 border-green-500/50 rounded-lg font-mono text-green-400 hover:bg-green-500/20 hover:border-green-400 transition-all duration-300"
                >
                  <span className="flex items-center justify-center gap-3">
                    <Terminal className="w-5 h-5" />
                    Yes, I'm Technical
                  </span>
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-green-500/50 opacity-0 group-hover:opacity-100 transition-opacity">
                    [Enter the matrix]
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(100,200,255,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelectView('general')}
                  className="group relative px-8 py-4 bg-cyan-500/10 border-2 border-cyan-500/50 rounded-lg font-mono text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all duration-300"
                >
                  <span className="flex items-center justify-center gap-3">
                    <User className="w-5 h-5" />
                    No, Keep it Simple
                  </span>
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity">
                    [Classic portfolio]
                  </span>
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-16 text-green-500/40 font-mono text-xs"
              >
                <p>Press any button to continue...</p>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="technical"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setShowTechnicalOptions(false)}
                className="mb-8 text-green-500/60 font-mono text-sm hover:text-green-400 transition-colors"
              >
                {'<'} Go Back
              </motion.button>

              <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl font-mono font-bold text-matrix-text glow-green mb-4"
              >
                {'>'} Select Interface_
              </motion.h2>
              <p className="text-green-400/60 font-mono mb-12">
                Choose your preferred way to explore
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {technicalOptions.map((option, index) => (
                  <motion.button
                    key={option.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onSelectView(option.id as ViewType)}
                    className="group relative p-6 bg-black/40 border border-green-500/30 rounded-xl hover:border-green-400/60 transition-all duration-300 overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${option.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    
                    <option.icon className="w-12 h-12 mx-auto mb-4 text-green-400 group-hover:text-green-300 transition-colors" />
                    
                    <h3 className="text-xl font-mono font-bold text-green-300 mb-2">
                      {option.title}
                    </h3>
                    
                    <p className="text-sm text-green-500/60 font-mono">
                      {option.description}
                    </p>

                    <div className="mt-4 text-green-500/40 font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      [Click to launch]
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LandingPage;
