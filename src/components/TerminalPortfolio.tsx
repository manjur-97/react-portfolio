import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { cvData, terminalCommands } from '@/data/cvData';

interface TerminalPortfolioProps {
  onBack: () => void;
}

interface OutputLine {
  type: 'command' | 'output' | 'error' | 'success';
  content: string;
}

const TerminalPortfolio = ({ onBack }: TerminalPortfolioProps) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<OutputLine[]>([
    { type: 'output', content: 'Welcome to manjur-term v1.0.0' },
    { type: 'output', content: 'Type "help" to see available commands\n' },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const processCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const parts = trimmed.split(' ');
    const command = parts[0];
    const args = parts.slice(1);

    let output: string;

    switch (command) {
      case 'help':
        output = terminalCommands.help;
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'whoami':
        output = terminalCommands.whoami(cvData);
        break;

      case 'neofetch':
        output = terminalCommands.neofetch(cvData);
        break;

      case 'ls':
        output = terminalCommands.ls;
        break;

      case 'skills':
        output = `
Technical Skills:
━━━━━━━━━━━━━━━━
Languages & Frameworks:
  ${cvData.skills.languages.join(', ')}

Databases:
  ${cvData.skills.databases.join(', ')}

Frontend:
  ${cvData.skills.frontend.join(', ')}

Tools:
  ${cvData.skills.tools.join(', ')}
`;
        break;

      case 'experience':
        output = cvData.experiences.map(exp => `
┌─ ${exp.company}
│  ${exp.role} | ${exp.period}
│
${exp.projects.map(p => `│  ◆ ${p.name}
│    ${p.description.substring(0, 100)}...
│    Tech: ${p.techStack.join(', ')}`).join('\n│\n')}
└────────────────────────`).join('\n');
        break;

      case 'education':
        output = cvData.education.map(edu => `
  📚 ${edu.degree}
     ${edu.institution}
     Year: ${edu.year} | ${edu.grade}`).join('\n');
        break;

      case 'projects':
        output = cvData.experiences.flatMap(exp => 
          exp.projects.map(p => `
  🔹 ${p.name}
     ${p.description.substring(0, 80)}...
     Stack: ${p.techStack.join(' | ')}`)).join('\n');
        break;

      case 'contact':
        output = `
Contact Information:
━━━━━━━━━━━━━━━━━━━
  📍 Location: ${cvData.location}
  📱 Phone: ${cvData.phone}
  📧 Email: ${cvData.email}
  🐙 GitHub: ${cvData.github}
  💼 LinkedIn: ${cvData.linkedin}
  🌐 Website: ${cvData.website}
`;
        break;

      case 'cat':
        if (args[0] === 'about.md' || args[0] === 'about') {
          output = `
# About Me
${cvData.objective}
`;
        } else if (args[0] === 'contact.txt' || args[0] === 'contact') {
          output = `Location: ${cvData.location}\nPhone: ${cvData.phone}\nEmail: ${cvData.email}`;
        } else {
          output = `cat: ${args[0] || '?'}: No such file or directory`;
        }
        break;

      case 'exit':
        onBack();
        return;

      case '':
        return;

      default:
        output = `bash: ${command}: command not found\nType 'help' for available commands`;
    }

    setHistory(prev => [
      ...prev,
      { type: 'command', content: `manjur@dev:~$ ${cmd}` },
      { type: 'output', content: output },
    ]);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      processCommand(input);
      setCommandHistory(prev => [...prev, input]);
      setHistoryIndex(-1);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const commands = ['help', 'whoami', 'skills', 'experience', 'education', 'projects', 'contact', 'clear', 'neofetch', 'ls', 'cat', 'exit'];
      const match = commands.find(c => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <div className="min-h-screen terminal-container p-4 relative scanlines">
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="fixed top-4 left-4 z-50 flex items-center gap-2 px-4 py-2 text-terminal-dim hover:text-terminal-text transition-colors font-mono text-sm border border-terminal-dim/30 rounded hover:border-terminal-text/50"
      >
        <ArrowLeft className="w-4 h-4" />
        Exit Terminal
      </motion.button>

      <div className="max-w-4xl mx-auto pt-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="border border-terminal-dim/30 rounded-lg overflow-hidden"
        >
          {/* Terminal Header */}
          <div className="flex items-center gap-2 px-4 py-2 bg-terminal-bg border-b border-terminal-dim/30">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-terminal-dim text-sm ml-4">manjur@dev: ~</span>
          </div>

          {/* Terminal Output */}
          <div
            ref={outputRef}
            className="p-4 h-[70vh] overflow-y-auto font-mono text-sm leading-relaxed"
            onClick={() => inputRef.current?.focus()}
          >
            {history.map((line, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.1 }}
                className={`whitespace-pre-wrap mb-1 ${
                  line.type === 'command' ? 'text-terminal-prompt' : 
                  line.type === 'error' ? 'text-red-400' : 
                  line.type === 'success' ? 'text-green-300' : 
                  'text-terminal-text'
                }`}
              >
                {line.content}
              </motion.div>
            ))}

            {/* Input Line */}
            <div className="flex items-center">
              <span className="text-terminal-prompt">manjur@dev:~$ </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-none outline-none text-terminal-text font-mono caret-terminal-cursor"
                spellCheck={false}
                autoComplete="off"
              />
              <span className="terminal-cursor" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-terminal-dim/50 text-xs font-mono text-center"
        >
          💡 Tip: Use Tab for autocomplete, Arrow keys for history
        </motion.div>
      </div>
    </div>
  );
};

export default TerminalPortfolio;
