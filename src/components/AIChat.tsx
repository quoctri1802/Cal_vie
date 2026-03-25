import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Loader2, Settings, Sparkles, Brain, Stethoscope, Palette, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { askGemini } from '../services/geminiService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatSettings {
  primaryColor: string;
  aiAvatar: 'bot' | 'sparkles' | 'brain' | 'stethoscope';
  aiName: string;
}

const AVATAR_ICONS = {
  bot: Bot,
  sparkles: Sparkles,
  brain: Brain,
  stethoscope: Stethoscope,
};

const COLOR_OPTIONS = [
  { name: 'Emerald', value: 'bg-emerald-600', hover: 'hover:bg-emerald-700', text: 'text-emerald-600', ring: 'focus:ring-emerald-500', light: 'bg-emerald-50' },
  { name: 'Indigo', value: 'bg-indigo-600', hover: 'hover:bg-indigo-700', text: 'text-indigo-600', ring: 'focus:ring-indigo-500', light: 'bg-indigo-50' },
  { name: 'Rose', value: 'bg-rose-600', hover: 'hover:bg-rose-700', text: 'text-rose-600', ring: 'focus:ring-rose-500', light: 'bg-rose-50' },
  { name: 'Slate', value: 'bg-slate-800', hover: 'hover:bg-slate-900', text: 'text-slate-800', ring: 'focus:ring-slate-500', light: 'bg-slate-50' },
  { name: 'Violet', value: 'bg-violet-600', hover: 'hover:bg-violet-700', text: 'text-violet-600', ring: 'focus:ring-violet-500', light: 'bg-violet-50' },
];

export const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<ChatSettings>(() => {
    const saved = localStorage.getItem('vietcalc_chat_settings');
    return saved ? JSON.parse(saved) : {
      primaryColor: 'Emerald',
      aiAvatar: 'bot',
      aiName: 'Trợ lý VietCalc AI'
    };
  });

  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Chào bác sĩ, tôi có thể giúp gì cho bạn về các thang điểm lâm sàng hôm nay?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('vietcalc_chat_settings', JSON.stringify(settings));
  }, [settings]);

  const activeColor = COLOR_OPTIONS.find(c => c.name === settings.primaryColor) || COLOR_OPTIONS[0];
  const AIAvatarIcon = AVATAR_ICONS[settings.aiAvatar];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages: Message[] = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    // Pass history (excluding the very first greeting if it's just a static one)
    const response = await askGemini(userMessage, messages);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  const clearChat = () => {
    setMessages([{ role: 'assistant', content: 'Chào bác sĩ, tôi có thể giúp gì cho bạn về các thang điểm lâm sàng hôm nay?' }]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="absolute bottom-16 right-0 w-[calc(100vw-3rem)] sm:w-[400px] max-w-[400px] h-[500px] max-h-[calc(100vh-120px)] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden"
            >
            {/* Header */}
            <div className={`p-4 ${activeColor.value} text-white flex items-center justify-between transition-colors duration-300`}>
              <div className="flex items-center gap-2">
                <AIAvatarIcon size={20} />
                <span className="font-medium">{settings.aiName}</span>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={clearChat}
                  className="p-1 hover:bg-white/20 rounded-full transition-colors"
                  title="Xóa cuộc hội thoại"
                >
                  <Trash2 size={18} />
                </button>
                <button 
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-1 hover:bg-white/20 rounded-full transition-colors"
                  title="Cài đặt giao diện"
                >
                  <Settings size={18} />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Settings Panel */}
                {showSettings && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 overflow-hidden"
                  >
                    <div className="p-4 space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
                          <Palette size={12} /> Màu sắc chủ đạo
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {COLOR_OPTIONS.map(color => (
                            <button
                              key={color.name}
                              onClick={() => setSettings(prev => ({ ...prev, primaryColor: color.name }))}
                              className={`w-6 h-6 rounded-full ${color.value} ${settings.primaryColor === color.name ? 'ring-2 ring-offset-2 ring-slate-400 dark:ring-slate-600' : 'opacity-70 hover:opacity-100'}`}
                              title={color.name}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
                          <Bot size={12} /> Biểu tượng AI
                        </label>
                        <div className="flex gap-3">
                          {(Object.keys(AVATAR_ICONS) as Array<keyof typeof AVATAR_ICONS>).map(key => {
                            const Icon = AVATAR_ICONS[key];
                            return (
                              <button
                                key={key}
                                onClick={() => setSettings(prev => ({ ...prev, aiAvatar: key }))}
                                className={`p-2 rounded-lg border transition-all ${settings.aiAvatar === key ? `border-slate-900 dark:border-emerald-500 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white` : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'}`}
                              >
                                <Icon size={18} />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Tên trợ lý</label>
                        <input 
                          type="text"
                          value={settings.aiName}
                          onChange={(e) => setSettings(prev => ({ ...prev, aiName: e.target.value }))}
                          className="w-full px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-600 outline-none dark:text-white"
                          placeholder="Nhập tên trợ lý..."
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950"
            >
              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? `${activeColor.light} dark:bg-slate-800 ${activeColor.text}` : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'}`}>
                      {msg.role === 'user' ? <User size={16} /> : <AIAvatarIcon size={16} />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm transition-colors duration-300 ${
                      msg.role === 'user' 
                        ? `${activeColor.value} text-white rounded-tr-none shadow-md` 
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-tl-none shadow-sm'
                    }`}>
                      {msg.role === 'assistant' ? (
                        <div className="prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-slate-800 prose-pre:text-slate-100">
                          <ReactMarkdown>{msg.content}</ReactMarkdown>
                        </div>
                      ) : (
                        msg.content
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 items-center text-slate-400 dark:text-slate-500 text-xs ml-10">
                    <Loader2 size={14} className="animate-spin" />
                    <span>AI đang trả lời...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Hỏi AI về y khoa..."
                  className={`flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-full px-4 py-2 text-sm focus:ring-2 ${activeColor.ring} outline-none transition-all dark:text-white`}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className={`w-10 h-10 ${activeColor.value} ${activeColor.hover} text-white rounded-full flex items-center justify-center disabled:opacity-50 transition-all duration-300 shadow-sm`}
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 ${activeColor.value} ${activeColor.hover} text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-all active:scale-95 duration-300`}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};
