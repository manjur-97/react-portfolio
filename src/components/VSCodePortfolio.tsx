import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight, ChevronDown, File, Folder, X, Settings, Search, GitBranch, Bug, Blocks } from 'lucide-react';
import { cvData } from '@/data/cvData';

interface VSCodePortfolioProps {
  onBack: () => void;
}

type FileType = 'about' | 'skills' | 'experience' | 'education' | 'contact' | 'projects';

const VSCodePortfolio = ({ onBack }: VSCodePortfolioProps) => {
  const [activeFile, setActiveFile] = useState<FileType>('about');
  const [openFiles, setOpenFiles] = useState<FileType[]>(['about']);
  const [expandedFolders, setExpandedFolders] = useState<string[]>(['src', 'portfolio']);

  const toggleFolder = (folder: string) => {
    setExpandedFolders(prev => 
      prev.includes(folder) ? prev.filter(f => f !== folder) : [...prev, folder]
    );
  };

  const openFile = (file: FileType) => {
    if (!openFiles.includes(file)) {
      setOpenFiles(prev => [...prev, file]);
    }
    setActiveFile(file);
  };

  const closeFile = (file: FileType, e: React.MouseEvent) => {
    e.stopPropagation();
    const newOpenFiles = openFiles.filter(f => f !== file);
    setOpenFiles(newOpenFiles);
    if (activeFile === file && newOpenFiles.length > 0) {
      setActiveFile(newOpenFiles[newOpenFiles.length - 1]);
    }
  };

  const files = [
    { name: 'about.tsx', type: 'about' as FileType },
    { name: 'skills.json', type: 'skills' as FileType },
    { name: 'experience.ts', type: 'experience' as FileType },
    { name: 'education.md', type: 'education' as FileType },
    { name: 'projects.tsx', type: 'projects' as FileType },
    { name: 'contact.json', type: 'contact' as FileType },
  ];

  const renderFileContent = () => {
    switch (activeFile) {
      case 'about':
        return (
          <div className="text-sm">
            <LineNumber n={1} /><span className="syntax-keyword">import</span> <span className="text-vscode-text">React</span> <span className="syntax-keyword">from</span> <span className="syntax-string">'react'</span>;
            <br /><LineNumber n={2} />
            <br /><LineNumber n={3} /><span className="syntax-comment">// Full Stack Developer Profile</span>
            <br /><LineNumber n={4} /><span className="syntax-keyword">const</span> <span className="syntax-function">Developer</span> = () {'{'}
            <br /><LineNumber n={5} />  <span className="syntax-keyword">const</span> name = <span className="syntax-string">"{cvData.name}"</span>;
            <br /><LineNumber n={6} />  <span className="syntax-keyword">const</span> title = <span className="syntax-string">"{cvData.title}"</span>;
            <br /><LineNumber n={7} />  <span className="syntax-keyword">const</span> location = <span className="syntax-string">"{cvData.location}"</span>;
            <br /><LineNumber n={7} />  <span className="syntax-keyword">const</span> contact = <span className="syntax-string">"{cvData.phone}"</span>;
            <br /><LineNumber n={8} />
            <br /><LineNumber n={9} />  <span className="syntax-comment">/*</span>
            <br /><LineNumber n={10} />  <span className="syntax-comment"> * Career Objective:</span>
            {cvData.objective.split('\n').map((line, i) => (
              <span key={i}><br /><LineNumber n={11 + i} />  <span className="syntax-comment"> * {line}</span></span>
            ))}
            <br /><LineNumber n={15} />  <span className="syntax-comment"> */</span>
            <br /><LineNumber n={16} />
            <br /><LineNumber n={17} />  <span className="syntax-keyword">return</span> {'<'}<span className="syntax-function">Profile</span> {'/>'};
            <br /><LineNumber n={18} />{'}'};
            <br /><LineNumber n={19} />
            <br /><LineNumber n={20} /><span className="syntax-keyword">export default</span> Developer;
          </div>
        );

      case 'skills':
        return (
          <div className="text-sm">
            <LineNumber n={1} />{'{'}
            <br /><LineNumber n={2} />  <span className="syntax-string">"languages"</span>: [
            {cvData.skills.languages.map((skill, i) => (
              <span key={i}><br /><LineNumber n={3 + i} />    <span className="syntax-string">"{skill}"</span>{i < cvData.skills.languages.length - 1 ? ',' : ''}</span>
            ))}
            <br /><LineNumber n={9} />  ],
            <br /><LineNumber n={10} />  <span className="syntax-string">"databases"</span>: [
            {cvData.skills.databases.map((skill, i) => (
              <span key={i}><br /><LineNumber n={11 + i} />    <span className="syntax-string">"{skill}"</span>{i < cvData.skills.databases.length - 1 ? ',' : ''}</span>
            ))}
            <br /><LineNumber n={13} />  ],
            <br /><LineNumber n={14} />  <span className="syntax-string">"frontend"</span>: [
            {cvData.skills.frontend.map((skill, i) => (
              <span key={i}><br /><LineNumber n={15 + i} />    <span className="syntax-string">"{skill}"</span>{i < cvData.skills.frontend.length - 1 ? ',' : ''}</span>
            ))}
            <br /><LineNumber n={19} />  ],
            <br /><LineNumber n={20} />  <span className="syntax-string">"tools"</span>: [
            {cvData.skills.tools.map((skill, i) => (
              <span key={i}><br /><LineNumber n={21 + i} />    <span className="syntax-string">"{skill}"</span>{i < cvData.skills.tools.length - 1 ? ',' : ''}</span>
            ))}
            <br /><LineNumber n={29} />  ]
            <br /><LineNumber n={30} />{'}'}
          </div>
        );

      case 'experience':
        return (
          <div className="text-sm">
            <LineNumber n={1} /><span className="syntax-keyword">interface</span> <span className="syntax-function">Experience</span> {'{'}
            <br /><LineNumber n={2} />  company: <span className="syntax-function">string</span>;
            <br /><LineNumber n={3} />  role: <span className="syntax-function">string</span>;
            <br /><LineNumber n={4} />  period: <span className="syntax-function">string</span>;
            <br /><LineNumber n={5} />{'}'}
            <br /><LineNumber n={6} />
            <br /><LineNumber n={7} /><span className="syntax-keyword">const</span> experiences: <span className="syntax-function">Experience</span>[] = [
            {cvData.experiences.map((exp, i) => (
              <span key={i}>
                <br /><LineNumber n={8 + i * 6} />  {'{'}
                <br /><LineNumber n={9 + i * 6} />    company: <span className="syntax-string">"{exp.company}"</span>,
                <br /><LineNumber n={10 + i * 6} />    role: <span className="syntax-string">"{exp.role}"</span>,
                <br /><LineNumber n={11 + i * 6} />    period: <span className="syntax-string">"{exp.period}"</span>,
                <br /><LineNumber n={12 + i * 6} />  {'}'}{i < cvData.experiences.length - 1 ? ',' : ''}
              </span>
            ))}
            <br /><LineNumber n={26} />];
            <br /><LineNumber n={27} />
            <br /><LineNumber n={28} /><span className="syntax-keyword">export</span> {'{ experiences }'};
          </div>
        );

      case 'education':
        return (
          <div className="text-sm">
            <LineNumber n={1} /># Education
            <br /><LineNumber n={2} />
            {cvData.education.map((edu, i) => (
              <span key={i}>
                <br /><LineNumber n={3 + i * 5} />## {edu.degree}
                <br /><LineNumber n={4 + i * 5} />
                <br /><LineNumber n={5 + i * 5} />- **Institution:** {edu.institution}
                <br /><LineNumber n={6 + i * 5} />- **Year:** {edu.year}
                <br /><LineNumber n={7 + i * 5} />- **Grade:** {edu.grade}
                <br /><LineNumber n={8 + i * 5} />
              </span>
            ))}
          </div>
        );

      case 'projects':
        return (
          <div className="text-sm">
            <LineNumber n={1} /><span className="syntax-keyword">import</span> {'{ Project }'} <span className="syntax-keyword">from</span> <span className="syntax-string">'./types'</span>;
            <br /><LineNumber n={2} />
            {cvData.experiences.flatMap((exp, expIndex) => 
              exp.projects.map((project, projIndex) => (
                <span key={`${expIndex}-${projIndex}`}>
                  <br /><LineNumber n={3 + (expIndex * 10) + (projIndex * 8)} /><span className="syntax-comment">// {exp.company}</span>
                  <br /><LineNumber n={4 + (expIndex * 10) + (projIndex * 8)} /><span className="syntax-keyword">const</span> <span className="syntax-function">{project.name.replace(/\s+/g, '')}</span>: Project = {'{'}
                  <br /><LineNumber n={5 + (expIndex * 10) + (projIndex * 8)} />  name: <span className="syntax-string">"{project.name}"</span>,
                  <br /><LineNumber n={5 + (expIndex * 10) + (projIndex * 8)} />  name: <span className="syntax-string">"{project.description}"</span>,
                  <br /><LineNumber n={6 + (expIndex * 10) + (projIndex * 8)} />  stack: [<span className="syntax-string">{project.techStack.map(t => `"${t}"`).join(', ')}</span>],
                  <br /><LineNumber n={7 + (expIndex * 10) + (projIndex * 8)} />{'}'};
                  <br /><LineNumber n={8 + (expIndex * 10) + (projIndex * 8)} />
                </span>
              ))
            )}
          </div>
        );

      case 'contact':
        return (
          <div className="text-sm">
            <LineNumber n={1} />{'{'}
            <br /><LineNumber n={2} />  <span className="syntax-string">"name"</span>: <span className="syntax-string">"{cvData.name}"</span>,
            <br /><LineNumber n={3} />  <span className="syntax-string">"location"</span>: <span className="syntax-string">"{cvData.location}"</span>,
            <br /><LineNumber n={4} />  <span className="syntax-string">"phone"</span>: <span className="syntax-string">"{cvData.phone}"</span>,
            <br /><LineNumber n={5} />  <span className="syntax-string">"email"</span>: <span className="syntax-string">"{cvData.email}"</span>,
            <br /><LineNumber n={6} />  <span className="syntax-string">"github"</span>: <span className="syntax-string">"{cvData.github}"</span>,
            <br /><LineNumber n={7} />  <span className="syntax-string">"linkedin"</span>: <span className="syntax-string">"{cvData.linkedin}"</span>,
            <br /><LineNumber n={8} />  <span className="syntax-string">"website"</span>: <span className="syntax-string">"{cvData.website}"</span>
            <br /><LineNumber n={9} />{'}'}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen vscode-container flex flex-col">
      {/* Title Bar */}
      <div className="flex items-center justify-between px-4 py-1 bg-vscode-sidebar border-b border-vscode-bg">
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={onBack}
            className="flex items-center gap-2 text-vscode-text/60 hover:text-vscode-text text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Exit
          </motion.button>
        </div>
        <div className="text-sm text-vscode-text/60">
          {activeFile}.{activeFile === 'skills' || activeFile === 'contact' ? 'json' : activeFile === 'education' ? 'md' : 'tsx'} - Manjur's Portfolio - VS Code
        </div>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <div className="w-3 h-3 rounded-full bg-red-500" />
        </div>
      </div>

      <div className="flex flex-1">
        {/* Activity Bar */}
        <div className="w-12 bg-vscode-sidebar flex flex-col items-center py-2 gap-4 border-r border-vscode-bg">
          <File className="w-6 h-6 text-vscode-text" />
          <Search className="w-6 h-6 text-vscode-text/40" />
          <GitBranch className="w-6 h-6 text-vscode-text/40" />
          <Bug className="w-6 h-6 text-vscode-text/40" />
          <Blocks className="w-6 h-6 text-vscode-text/40" />
          <div className="flex-1" />
          <Settings className="w-6 h-6 text-vscode-text/40" />
        </div>

        {/* Sidebar */}
        <div className="w-56 bg-vscode-sidebar border-r border-vscode-bg overflow-y-auto">
          <div className="p-2 text-xs text-vscode-text/60 uppercase tracking-wider">Explorer</div>
          
          <div className="px-2">
            {/* src folder */}
            <button
              onClick={() => toggleFolder('src')}
              className="flex items-center gap-1 w-full text-left py-1 text-sm text-vscode-text hover:bg-vscode-active rounded"
            >
              {expandedFolders.includes('src') ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              <Folder className="w-4 h-4 text-yellow-400" />
              <span>src</span>
            </button>

            {expandedFolders.includes('src') && (
              <div className="ml-4">
                <button
                  onClick={() => toggleFolder('portfolio')}
                  className="flex items-center gap-1 w-full text-left py-1 text-sm text-vscode-text hover:bg-vscode-active rounded"
                >
                  {expandedFolders.includes('portfolio') ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  <Folder className="w-4 h-4 text-yellow-400" />
                  <span>portfolio</span>
                </button>

                {expandedFolders.includes('portfolio') && (
                  <div className="ml-4">
                    {files.map(file => (
                      <button
                        key={file.type}
                        onClick={() => openFile(file.type)}
                        className={`flex items-center gap-1 w-full text-left py-1 px-2 text-sm rounded ${
                          activeFile === file.type ? 'bg-vscode-active text-vscode-text' : 'text-vscode-text/70 hover:bg-vscode-active'
                        }`}
                      >
                        <File className="w-4 h-4 text-vscode-accent" />
                        <span>{file.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Main Editor */}
        <div className="flex-1 flex flex-col">
          {/* Tabs */}
          <div className="flex bg-vscode-sidebar border-b border-vscode-bg overflow-x-auto">
            {openFiles.map(file => (
              <button
                key={file}
                onClick={() => setActiveFile(file)}
                className={`flex items-center gap-2 px-4 py-2 text-sm border-r border-vscode-bg ${
                  activeFile === file 
                    ? 'bg-vscode-bg text-vscode-text border-t-2 border-t-vscode-accent' 
                    : 'text-vscode-text/60 hover:bg-vscode-active'
                }`}
              >
                <File className="w-4 h-4" />
                {file}.{file === 'skills' || file === 'contact' ? 'json' : file === 'education' ? 'md' : 'tsx'}
                <X 
                  className="w-3 h-3 hover:bg-vscode-text/20 rounded" 
                  onClick={(e) => closeFile(file, e)}
                />
              </button>
            ))}
          </div>

          {/* Editor Content */}
          <div className="flex-1 overflow-auto p-4 font-mono">
            <motion.div
              key={activeFile}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {renderFileContent()}
            </motion.div>
          </div>

          {/* Status Bar */}
          <div className="flex items-center justify-between px-4 py-1 bg-vscode-accent text-white text-xs">
            <div className="flex items-center gap-4">
              <span>main</span>
              <span>UTF-8</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Ln 1, Col 1</span>
              <span>TypeScript React</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const LineNumber = ({ n }: { n: number }) => (
  <span className="inline-block w-8 text-right mr-4 text-vscode-text/30 select-none">{n}</span>
);

export default VSCodePortfolio;
