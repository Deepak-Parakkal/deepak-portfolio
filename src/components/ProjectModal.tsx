import React, { useState } from 'react';
import { X, ExternalLink, ShieldCheck, Terminal, Copy, Check, Lock, Unlock, RefreshCw } from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [inputText, setInputText] = useState('CYBERSECURITY_CONFIDENTIAL_MESSAGE_2026');
  const [shiftKey, setShiftKey] = useState<number>(3);
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [copied, setCopied] = useState(false);

  if (!project) return null;

  const isCaesarApp = project.id === 'caesar-cipher-web-app';

  const processCaesar = (text: string, shift: number, dir: 'encode' | 'decode'): string => {
    const s = dir === 'encode' ? shift : -shift;
    return text
      .split('')
      .map((char) => {
        const code = char.charCodeAt(0);
        if (code >= 65 && code <= 90) {
          return String.fromCharCode(((code - 65 + s + 2600) % 26) + 65);
        }
        if (code >= 97 && code <= 122) {
          return String.fromCharCode(((code - 97 + s + 2600) % 26) + 97);
        }
        return char;
      })
      .join('');
  };

  const outputText = processCaesar(inputText, shiftKey, mode);

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl glass-panel rounded-2xl p-6 sm:p-8 my-8">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-[#05070b] light:bg-slate-100 hover:bg-slate-800 light:hover:bg-slate-200 text-slate-400 hover:text-white light:hover:text-zinc-900 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-4 mb-6 pr-8">
          <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/35 flex items-center justify-center text-blue-400 light:text-blue-600 shrink-0">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-400 light:text-blue-700 text-xs font-mono font-medium">
              PROJECT OVERVIEW
            </span>
            <h3 className="text-2xl font-display font-bold text-white light:text-zinc-900 mt-1">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-lg bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-300 text-xs font-mono text-blue-400 light:text-blue-700 font-semibold"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Full Description */}
        <div className="space-y-4 text-slate-300 light:text-zinc-700 text-sm leading-relaxed mb-6">
          <p>{project.fullDescription}</p>
        </div>

        {/* Highlights List */}
        <div className="mb-6 p-4 rounded-xl bg-[#05070b] light:bg-slate-50 border border-white/10 light:border-slate-200">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 light:text-zinc-600 mb-3">
            Key Features &amp; Implementations:
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-200 light:text-zinc-800">
                <ShieldCheck className="w-4 h-4 text-blue-400 light:text-blue-600 shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Caesar Cipher Demo */}
        {isCaesarApp && (
          <div className="mb-8 p-5 rounded-xl bg-[#05070b] light:bg-slate-100 border border-blue-500/35 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 light:border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-400 light:text-blue-600" />
                <span className="text-xs font-mono font-bold text-white light:text-zinc-900">
                  LIVE INTERACTIVE CAESAR CIPHER DEMO
                </span>
              </div>
              <span className="text-[11px] font-mono text-blue-400 light:text-blue-600">READY</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 light:text-zinc-600 mb-1">
                  OPERATION MODE
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setMode('encode')}
                    className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      mode === 'encode'
                        ? 'bg-blue-600 text-white'
                        : 'bg-[#0b0f17] light:bg-slate-200 text-slate-300 light:text-zinc-700'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" /> Encode
                  </button>
                  <button
                    onClick={() => setMode('decode')}
                    className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      mode === 'decode'
                        ? 'bg-white text-[#05070b]'
                        : 'bg-[#0b0f17] light:bg-slate-200 text-slate-300 light:text-zinc-700'
                    }`}
                  >
                    <Unlock className="w-3.5 h-3.5" /> Decode
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 light:text-zinc-600 mb-1">
                  SHIFT KEY: <span className="text-blue-400 light:text-blue-600 font-bold">{shiftKey}</span>
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="1"
                    max="25"
                    value={shiftKey}
                    onChange={(e) => setShiftKey(parseInt(e.target.value))}
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                  <button
                    onClick={() => setShiftKey(3)}
                    title="Reset Shift Key to 3"
                    className="p-1.5 rounded-lg bg-[#0b0f17] light:bg-slate-200 text-slate-300 light:text-zinc-700 hover:text-blue-400 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 light:text-zinc-600 mb-1">
                INPUT MESSAGE
              </label>
              <textarea
                rows={2}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full p-2.5 rounded-lg bg-[#0b0f17] light:bg-white border border-white/10 light:border-slate-300 font-mono text-xs text-white light:text-zinc-900 focus:outline-none focus:border-blue-500"
              ></textarea>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-mono text-slate-400 light:text-zinc-600">
                  CIPHER RESULT ({mode.toUpperCase()}D WITH SHIFT {shiftKey})
                </label>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-blue-400 light:text-blue-600 hover:underline cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-blue-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied!' : 'Copy Result'}</span>
                </button>
              </div>
              <div className="p-3 rounded-lg bg-[#0b0f17] light:bg-zinc-900 border border-white/10 font-mono text-xs text-blue-300 break-all select-all">
                {outputText || '(Empty input)'}
              </div>
            </div>
          </div>
        )}

        {/* Modal Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10 light:border-slate-200">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#05070b] light:bg-slate-100 hover:bg-slate-900 border border-white/15 light:border-slate-300 text-xs font-semibold text-white light:text-zinc-800 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub Code</span>
            </a>
          )}

          {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </a>
          )}

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#0b0f17] light:bg-slate-200 hover:bg-slate-800 light:hover:bg-slate-300 text-xs font-semibold text-slate-300 light:text-zinc-800 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
