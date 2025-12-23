import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Folder, FileText, User, Briefcase, GraduationCap, Mail, X, Minus, Square, Code } from 'lucide-react';
import { cvData } from '@/data/cvData';

interface DesktopPortfolioProps {
  onBack: () => void;
}

interface WindowState {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
  isMinimized: boolean;
  zIndex: number;
  position: { x: number; y: number };
}

const DesktopPortfolio = ({ onBack }: DesktopPortfolioProps) => {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [maxZIndex, setMaxZIndex] = useState(1);
  const [time] = useState(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));

  const desktopIcons = [
    { id: 'about', label: 'About Me', icon: <User className="w-8 h-8" /> },
    { id: 'skills', label: 'Skills', icon: <Code className="w-8 h-8" /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase className="w-8 h-8" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-8 h-8" /> },
    { id: 'projects', label: 'Projects', icon: <Folder className="w-8 h-8" /> },
    { id: 'contact', label: 'Contact', icon: <Mail className="w-8 h-8" /> },
  ];

  const getWindowContent = (id: string): React.ReactNode => {
    switch (id) {
      case 'about':
        return (
          <div className="p-4 text-desktop-text">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-desktop-accent to-blue-600 flex items-center justify-center text-2xl font-bold">
                MR
              </div>
              <div>
                <h2 className="text-xl font-bold">{cvData.name}</h2>
                <p className="text-desktop-text/70">{cvData.title}</p>
                <p className="text-desktop-text/50 text-sm">{cvData.location}</p>
              </div>
            </div>
            <div className="bg-desktop-bg/50 rounded-lg p-4">
              <h3 className="font-semibold mb-2 text-desktop-accent">Career Objective</h3>
              <p className="text-sm leading-relaxed text-desktop-text/80">{cvData.objective}</p>
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="p-4 text-desktop-text">
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(cvData.skills).map(([category, skills]) => (
                <div key={category} className="bg-desktop-bg/50 rounded-lg p-3">
                  <h3 className="font-semibold mb-2 text-desktop-accent capitalize">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill: string) => (
                      <span key={skill} className="px-2 py-1 bg-desktop-accent/20 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'experience':
        return (
          <div className="p-4 text-desktop-text space-y-4 max-h-96 overflow-y-auto">
            {cvData.experiences.map((exp, i) => (
              <div key={i} className="bg-desktop-bg/50 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-desktop-accent">{exp.role}</h3>
                    <p className="text-sm text-desktop-text/70">{exp.company}</p>
                  </div>
                  <span className="text-xs bg-desktop-accent/20 px-2 py-1 rounded">{exp.period}</span>
                </div>
                <div className="space-y-2">
                  {exp.projects.map((project, j) => (
                    <div key={j} className="text-sm">
                      <p className="font-medium">{project.name}</p>
                      <p className="text-desktop-text/60 text-xs">{project.techStack.join(' • ')}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 'education':
        return (
          <div className="p-4 text-desktop-text space-y-3">
            {cvData.education.map((edu, i) => (
              <div key={i} className="bg-desktop-bg/50 rounded-lg p-4 flex items-start gap-3">
                <GraduationCap className="w-10 h-10 text-desktop-accent flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">{edu.degree}</h3>
                  <p className="text-sm text-desktop-text/70">{edu.institution}</p>
                  <div className="flex gap-4 mt-1 text-xs text-desktop-text/50">
                    <span>{edu.year}</span>
                    <span>{edu.grade}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'projects':
        return (
          <div className="p-4 text-desktop-text">
            <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
              {cvData.experiences.flatMap(exp => exp.projects).map((project, i) => (
                <div key={i} className="bg-desktop-bg/50 rounded-lg p-3 hover:bg-desktop-bg/70 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-5 h-5 text-desktop-accent" />
                    <h3 className="font-medium text-sm truncate">{project.name}</h3>
                  </div>
                  <p className="text-xs text-desktop-text/60 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {project.techStack.slice(0, 3).map((tech, j) => (
                      <span key={j} className="text-[10px] bg-desktop-accent/20 px-1.5 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="p-4 text-desktop-text">
            <div className="space-y-3">
              {[
                { label: 'Location', value: cvData.location },
                { label: 'Phone', value: cvData.phone },
                { label: 'Email', value: cvData.email },
                { label: 'GitHub', value: cvData.github },
                { label: 'LinkedIn', value: cvData.linkedin },
                { label: 'Website', value: cvData.website },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-desktop-bg/50 rounded-lg p-3">
                  <span className="text-desktop-accent font-medium w-20">{item.label}</span>
                  <span className="text-sm text-desktop-text/80">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const openWindow = (id: string, title: string, icon: React.ReactNode) => {
    const existingWindow = windows.find(w => w.id === id);
    if (existingWindow) {
      bringToFront(id);
      if (existingWindow.isMinimized) {
        setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: false } : w));
      }
      return;
    }

    const newZIndex = maxZIndex + 1;
    setMaxZIndex(newZIndex);

    const newWindow: WindowState = {
      id,
      title,
      icon,
      content: getWindowContent(id),
      isMinimized: false,
      zIndex: newZIndex,
      position: { x: 100 + windows.length * 30, y: 50 + windows.length * 30 },
    };

    setWindows(prev => [...prev, newWindow]);
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
  };

  const minimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
  };

  const bringToFront = (id: string) => {
    const newZIndex = maxZIndex + 1;
    setMaxZIndex(newZIndex);
    setWindows(prev =>
      prev.map(w =>
        w.id === id ? { ...w, zIndex: newZIndex, isMinimized: false } : w
      )
    );
  };

  return (
    <div className="min-h-screen desktop-container relative overflow-hidden">
      {/* Desktop Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--desktop-accent)) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="fixed top-4 left-4 z-[9999] flex items-center gap-2 px-4 py-2 text-desktop-text/60 hover:text-desktop-text transition-colors text-sm bg-desktop-taskbar/80 rounded-lg backdrop-blur-sm border border-white/10"
      >
        <ArrowLeft className="w-4 h-4" />
        Exit Desktop
      </motion.button>

      {/* Desktop Icons */}
      <div className="relative z-0 p-8 pt-20 grid grid-cols-6 md:grid-cols-12 gap-4">
        {desktopIcons.map((icon, index) => (
          <motion.button
            key={icon.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openWindow(icon.id, icon.label, icon.icon)}
            className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer select-none"
          >
            <div className="text-desktop-accent">{icon.icon}</div>
            <span className="text-xs text-desktop-text text-center">{icon.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Windows */}
      <AnimatePresence>
        {windows.filter(w => !w.isMinimized).map(window => (
          <motion.div
            key={window.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            drag
            dragMomentum={false}
            onDragEnd={(_, info) => {
              setWindows(prev =>
                prev.map(w =>
                  w.id === window.id
                    ? {
                        ...w,
                        position: {
                          x: w.position.x + info.offset.x,
                          y: w.position.y + info.offset.y,
                        },
                      }
                    : w
                )
              );
            }}
            onMouseDown={() => bringToFront(window.id)}
            style={{ zIndex: window.zIndex, x: window.position.x, y: window.position.y }}
            className="absolute top-40 left-20 desktop-window rounded-lg overflow-hidden shadow-2xl min-w-[400px] max-w-[600px]"
          >
            {/* Window Title Bar */}
            <div className="desktop-titlebar flex items-center justify-between px-3 py-2 cursor-move">
              <div className="flex items-center gap-2 text-desktop-text">
                <span className="text-desktop-accent">{window.icon}</span>
                <span className="text-sm font-medium">{window.title}</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => minimizeWindow(window.id)}
                  className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/10"
                >
                  <Minus className="w-3 h-3 text-desktop-text/70" />
                </button>
                <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/10">
                  <Square className="w-3 h-3 text-desktop-text/70" />
                </button>
                <button
                  onClick={() => closeWindow(window.id)}
                  className="w-6 h-6 flex items-center justify-center rounded hover:bg-red-500"
                >
                  <X className="w-3 h-3 text-desktop-text/70" />
                </button>
              </div>
            </div>

            {/* Window Content */}
            <div className="bg-desktop-window/95 backdrop-blur-sm">
              {window.content}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Taskbar */}
      <div className="fixed bottom-0 left-0 right-0 desktop-taskbar h-12 flex items-center justify-between px-4 z-[9998]">
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded hover:bg-white/10">
            <div className="w-5 h-5 bg-desktop-accent rounded" />
          </button>
          
          {windows.map(window => (
            <button
              key={window.id}
              onClick={() => bringToFront(window.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm ${
                window.isMinimized ? 'bg-white/5' : 'bg-white/10'
              } hover:bg-white/15 text-desktop-text`}
            >
              {window.icon}
              <span className="hidden md:inline">{window.title}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-desktop-text/70 text-sm">
          <span>{time}</span>
          <span>{new Date().toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};

export default DesktopPortfolio;
