import { useState, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, Mic } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useVoiceAssistant } from "../hooks/useVoiceAssistant";
import { VoiceAssistant } from "./VoiceAssistant";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I am AgroLink Assistant. How can I help you optimize your farm or find fresh products today?' }
  ]);
  const [input, setInput] = useState("");
  const [showVoiceUI, setShowVoiceUI] = useState(false);
  const [selectedLang, setSelectedLang] = useState('en-IN');

  const { isListening, transcript, isSpeaking, isSupported, startListening, stopListening, speak, setTranscript } = useVoiceAssistant({
    lang: selectedLang,
    onResult: (res) => {
      setInput(res);
      // Optional: Auto-send if result is definitive
      if (res.length > 5) {
        setTimeout(() => {
          stopListening();
          setShowVoiceUI(false);
          handleSend(res);
        }, 1500);
      }
    },
    onEnd: () => setShowVoiceUI(false)
  });

  const handleSend = (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim()) return;
    
    const newMsgs = [...messages, { role: 'user', text: textToSend }];
    setMessages(newMsgs);
    setInput("");
    setTranscript("");
    
    // Simple mock response
    setTimeout(() => {
      const response = "Analyzing your request through our neural matrix... Our AI suggests that organic prices are currently optimizing for your region. Would you like a detailed report?";
      setMessages([...newMsgs, { role: 'ai', text: response }]);
      // Speak the response
      speak(response, selectedLang);
    }, 1000);
  };

  const toggleVoice = () => {
    if (!isSupported) {
      alert("Voice features are not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    if (isListening) {
      stopListening();
      setShowVoiceUI(false);
    } else {
      setShowVoiceUI(true);
      setTranscript("");
      startListening();
    }
  };

  return (
    <div className="fixed bottom-8 right-32 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-80 md:w-96 bg-brand-primary text-white rounded-[32px] border border-white/10 shadow-2xl flex flex-col h-[500px] overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-brand-accent" />
                <div>
                  <h4 className="font-display font-bold">AgroLink AI</h4>
                  <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-black">Neural Matrix</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setIsOpen(false);
                  window.speechSynthesis.cancel();
                  stopListening();
                }} 
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-6 space-y-5 scroll-smooth">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                    m.role === 'user' ? 'bg-brand-secondary text-white font-bold' : 'bg-white/5 text-white/80 border border-white/10'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-6 border-t border-white/5 flex gap-2">
              <div className="relative flex-grow">
                <input 
                  type="text" 
                  value={input || transcript}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder="Ask our intelligence..." 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-12 text-sm outline-none focus:border-brand-accent/50 transition-all placeholder:text-white/20"
                />
                <button 
                  onClick={toggleVoice}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-white/30 hover:text-brand-accent'}`}
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={() => handleSend()}
                className="p-4 bg-brand-accent text-brand-primary rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-brand-accent/20"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="w-16 h-16 bg-brand-secondary text-brand-primary rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden"
      >
        {!isOpen && <div className="absolute inset-0 bg-white/40 animate-ping opacity-20" />}
        <MessageSquare className="w-6 h-6 relative z-10" />
      </motion.button>

      <VoiceAssistant 
        isActive={showVoiceUI} 
        onClose={() => {
          stopListening();
          setShowVoiceUI(false);
          if (transcript) handleSend(transcript);
        }}
        transcript={transcript}
        isListening={isListening}
        isSpeaking={isSpeaking}
        currentLang={selectedLang}
        onLangChange={setSelectedLang}
      />
    </div>
  );
}
