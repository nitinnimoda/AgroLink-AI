import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, X, MessageSquare, Sparkles } from 'lucide-react';

interface VoiceAssistantProps {
  isActive: boolean;
  onClose: () => void;
  transcript: string;
  isListening: boolean;
  isSpeaking?: boolean;
  currentLang?: string;
  onLangChange?: (lang: string) => void;
}

const HINDI_MAPPINGS: Record<string, string> = {
  'doodh': 'milk',
  'milk': 'milk',
  'sabzi': 'vegetables',
  'vegetable': 'vegetables',
  'aata': 'grains',
  'wheat': 'grains',
  'chaaval': 'rice',
  'rice': 'rice',
  'kela': 'banana',
  'fruit': 'fruits',
  'phal': 'fruits',
  'tamatar': 'tomato',
  'aloo': 'potato',
  'aam': 'mango'
};

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ 
  isActive, onClose, transcript, isListening, isSpeaking, currentLang = 'en-IN', onLangChange 
}) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    if (isListening || isSpeaking) {
      const interval = setInterval(() => {
        setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isListening, isSpeaking]);

  return (
    <AnimatePresence>
      {isActive && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          {/* Backdrop blur effect */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-brand-primary/20 backdrop-blur-md pointer-events-auto"
            onClick={onClose}
          />

          {/* Assistant UI Carbon/Glass Frame */}
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-lg bg-white rounded-[40px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)] border border-white/50 p-8 md:p-12 pointer-events-auto overflow-hidden"
          >
            {/* AI Background Pulse */}
            {(isListening || isSpeaking) && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className={`absolute -top-1/2 -left-1/2 w-full h-full ${isSpeaking ? 'bg-brand-secondary' : 'bg-blue-500'} rounded-full blur-[120px]`}
                />
              </div>
            )}

            {/* Top Bar with AI Badge */}
            <div className="flex justify-between items-start mb-12">
              <div className="flex gap-4 text-left">
                <div className="w-12 h-12 rounded-2xl bg-brand-primary flex items-center justify-center shadow-lg shadow-blue-900/20">
                  <Sparkles className="w-6 h-6 text-white animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-black text-brand-primary tracking-tight">AgroLink Assistant</h3>
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${isListening ? 'bg-red-500 animate-ping' : isSpeaking ? 'bg-brand-secondary animate-pulse' : 'bg-gray-300'}`} />
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                      {isListening ? 'AI Engine: Listening' : isSpeaking ? 'AI Engine: Speaking' : 'Ready to search'}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
              >
                <X className="w-6 h-6 text-gray-400 group-hover:text-brand-primary" />
              </button>
            </div>

            {/* Language Selection */}
            <div className="flex justify-center gap-2 mb-8 relative z-10">
              {[
                { id: 'en-IN', label: 'English' },
                { id: 'hi-IN', label: 'Hindi' }
              ].map(lang => (
                <button
                  key={lang.id}
                  onClick={() => onLangChange?.(lang.id)}
                  className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    currentLang === lang.id 
                    ? 'bg-brand-primary text-white shadow-lg' 
                    : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            {/* Central Visualizer */}
            <div className="flex flex-col items-center justify-center gap-12 py-4">
              <div className="relative">
                {/* Ripple Animations */}
                {(isListening || isSpeaking) && [1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.8, opacity: 0.8 }}
                    animate={{ scale: 2.2 + i * 0.3, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.6 }}
                    className={`absolute inset-0 rounded-full ${isSpeaking ? 'bg-brand-secondary/10 border-brand-secondary/20' : 'bg-blue-500/10 border-blue-400/20'} border`}
                  />
                ))}

                {/* The Assistant Orb */}
                <motion.div 
                  animate={(isListening || isSpeaking) ? { 
                    scale: [1, 1.1, 1],
                    boxShadow: isSpeaking 
                      ? ["0 0 20px rgba(132,204,22,0.3)", "0 0 50px rgba(132,204,22,0.5)", "0 0 20px rgba(132,204,22,0.3)"]
                      : ["0 0 20px rgba(59,130,246,0.3)", "0 0 50px rgba(59,130,246,0.5)", "0 0 20px rgba(59,130,246,0.3)"]
                  } : {}}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className={`w-36 h-36 rounded-full flex items-center justify-center relative z-10 ${
                    isListening ? 'bg-gradient-to-tr from-blue-600 via-blue-500 to-indigo-400' : 
                    isSpeaking ? 'bg-gradient-to-tr from-brand-secondary via-lime-500 to-emerald-400' :
                    'bg-gray-50 border-2 border-gray-100'
                  }`}
                >
                  <Mic className={`w-14 h-14 ${isListening || isSpeaking ? 'text-white' : 'text-gray-300'}`} />
                  {(isListening || isSpeaking) && (
                    <div className="absolute inset-0 rounded-full border-2 border-white/20 border-dashed animate-[spin_8s_linear_infinite]" />
                  )}
                </motion.div>
                
                {/* Visualizer bars */}
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex items-end gap-1 h-12">
                  {(isListening || isSpeaking) ? Array.from({ length: 12 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [4, Math.random() * (isSpeaking ? 50 : 40) + 8, 4] }}
                      transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.05 }}
                      className={`w-1 ${isSpeaking ? 'bg-brand-secondary/60' : 'bg-blue-500/40'} rounded-full`}
                    />
                  )) : (
                    <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-6">Waiting for input</div>
                  )}
                </div>
              </div>

              {/* Live Text Area */}
              <div className="w-full text-center space-y-6">
                <div className="min-h-[100px] flex flex-col items-center justify-center">
                  {transcript ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-2"
                    >
                      <p className="text-3xl font-display font-medium text-brand-primary tracking-tight leading-tight">
                        "{transcript}"
                      </p>
                      <span className={`inline-block px-3 py-1 ${isSpeaking ? 'bg-brand-secondary/10 text-brand-primary' : 'bg-blue-50 text-blue-600'} rounded-full text-[10px] font-black uppercase tracking-tighter`}>
                        {isSpeaking ? 'Talking to you' : 'Converted to text'}
                      </span>
                    </motion.div>
                  ) : (
                    <div className="space-y-4 text-center">
                      <p className="text-2xl font-display font-medium text-gray-300 animate-pulse">
                        {isListening ? `Speak naturally${dots}` : isSpeaking ? `Responding${dots}` : 'Assistant Paused'}
                      </p>
                      <p className="text-xs text-gray-400 font-medium px-8 leading-relaxed max-w-xs mx-auto">
                        {currentLang === 'hi-IN' 
                          ? 'Koshish karein: "Taaza Tamatar", "Doodh", ya "Aam"' 
                          : 'Try saying "Fresh Tomatoes", "Milk", or "Mangoes"'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <button 
                onClick={onClose}
                className="py-5 bg-gray-50 hover:bg-gray-100 rounded-[24px] text-xs font-black uppercase tracking-widest text-gray-400 transition-all border border-gray-100 flex items-center justify-center gap-2"
              >
                <X className="w-4 h-4" /> Stop
              </button>
              <button 
                onClick={onClose}
                className="py-5 bg-brand-primary text-white rounded-[24px] text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-900/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                Done <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
