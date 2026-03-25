import React, { useState, useMemo, useEffect } from 'react';
import { Calculator, CalculatorInput } from '../types';
import { ChevronRight, Info, BookOpen, AlertCircle, ArrowLeft, Copy, Check, RotateCcw, Activity, Share2, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  calculator: Calculator;
  onBack: () => void;
  darkMode?: boolean;
}

export const CalculatorEngine: React.FC<Props> = ({ calculator, onBack, darkMode }) => {
  const [values, setValues] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    calculator.inputs.forEach(input => {
      if (input.defaultValue !== undefined) {
        initial[input.id] = input.defaultValue;
      } else if (input.type === 'boolean') {
        initial[input.id] = false;
      } else if (input.type === 'select' && input.options) {
        initial[input.id] = input.options[0].value;
      }
    });
    return initial;
  });

  const [copied, setCopied] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const result = useMemo(() => {
    try {
      return calculator.calculate(values);
    } catch (e) {
      return null;
    }
  }, [values, calculator]);

  const handleInputChange = (id: string, value: any) => {
    setValues(prev => ({ ...prev, [id]: value }));
  };

  const reset = () => {
    const initial: Record<string, any> = {};
    calculator.inputs.forEach(input => {
      if (input.defaultValue !== undefined) {
        initial[input.id] = input.defaultValue;
      } else if (input.type === 'boolean') {
        initial[input.id] = false;
      } else if (input.type === 'select' && input.options) {
        initial[input.id] = input.options[0].value;
      }
    });
    setValues(initial);
  };

  const copyResult = () => {
    if (!result) return;
    const text = `${calculator.name}: ${result.score} ${result.unit || ''}\nPhân loại: ${result.interpretation}\n(Tính toán bởi VietCalc)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareResult = () => {
    if (!result) return;
    const text = `${calculator.name}: ${result.score} ${result.unit || ''}\nPhân loại: ${result.interpretation}\n(Tính toán bởi VietCalc)`;
    if (navigator.share) {
      navigator.share({
        title: 'Kết quả VietCalc',
        text: text,
        url: window.location.href,
      }).catch(() => {});
    } else {
      copyResult();
    }
  };

  const severityColors = {
    low: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800',
    normal: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800',
    medium: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800',
    high: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800',
    critical: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800',
  };

  return (
    <div className="max-w-4xl mx-auto pb-32 md:pb-20">
      <div className="flex items-center justify-between mb-8 px-1">
        <button 
          onClick={onBack}
          className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-sm uppercase tracking-wider">Quay lại</span>
        </button>
        <button 
          onClick={reset}
          className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <RotateCcw size={16} />
          Làm mới
        </button>
      </div>

      <div className="mb-10 space-y-4 px-1">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">{calculator.name}</h1>
          <p className="text-sm md:text-base text-slate-400 dark:text-slate-500 font-medium italic">{calculator.nameEn}</p>
        </div>
        <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">{calculator.description}</p>
        
        {calculator.author && (
          <div className="flex items-center gap-2 pt-2">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <User size={16} />
            </div>
            <div className="text-sm">
              <span className="font-bold text-slate-700 dark:text-slate-300">{calculator.author}</span>
              {calculator.authorTitle && (
                <span className="text-slate-400 dark:text-slate-500 ml-2 border-l border-slate-200 dark:border-slate-800 pl-2">{calculator.authorTitle}</span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start px-1">
        {/* Inputs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-5 md:p-8 space-y-8">
              {calculator.inputs.map(input => (
                <div key={input.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center">
                      {input.label}
                      {input.tooltip && (
                        <div className="ml-2 relative">
                          <button 
                            onClick={() => setActiveTooltip(activeTooltip === input.id ? null : input.id)}
                            onBlur={() => setTimeout(() => setActiveTooltip(null), 200)}
                            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-help transition-colors p-1"
                          >
                            <Info size={14} />
                          </button>
                          <AnimatePresence>
                            {activeTooltip === input.id && (
                              <motion.div 
                                initial={{ opacity: 0, y: 5, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 5, scale: 0.95 }}
                                className="absolute bottom-full left-0 sm:left-1/2 sm:-translate-x-1/2 mb-3 w-64 p-4 bg-slate-900 dark:bg-slate-800 text-white text-xs rounded-2xl shadow-2xl z-50 border border-slate-800 dark:border-slate-700"
                              >
                                <div className="relative z-10">{input.tooltip}</div>
                                <div className="hidden sm:block absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 dark:bg-slate-800 rotate-45 border-r border-b border-slate-800 dark:border-slate-700" />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </label>
                    {input.unit && <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{input.unit}</span>}
                  </div>

                  {input.type === 'boolean' && (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleInputChange(input.id, false)}
                        className={`py-3 rounded-xl border-2 text-sm font-bold transition-all ${!values[input.id] ? 'bg-slate-900 border-slate-900 text-white dark:bg-emerald-600 dark:border-emerald-600' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'}`}
                      >
                        Không
                      </button>
                      <button
                        onClick={() => handleInputChange(input.id, true)}
                        className={`py-3 rounded-xl border-2 text-sm font-bold transition-all ${values[input.id] ? 'bg-slate-900 border-slate-900 text-white dark:bg-emerald-600 dark:border-emerald-600' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'}`}
                      >
                        Có
                      </button>
                    </div>
                  )}

                  {input.type === 'select' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {input.options?.map(opt => (
                        <button
                          key={opt.value}
                          onClick={() => handleInputChange(input.id, opt.value)}
                          className={`px-4 py-3 rounded-xl border-2 text-sm font-bold text-left transition-all ${values[input.id] === opt.value ? 'bg-slate-900 border-slate-900 text-white dark:bg-emerald-600 dark:border-emerald-600' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'}`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {input.type === 'number' && (
                    <input
                      type="number"
                      value={values[input.id] || ''}
                      onChange={(e) => handleInputChange(input.id, Number(e.target.value))}
                      placeholder="0.0"
                      className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-lg font-bold focus:ring-2 focus:ring-slate-900 dark:focus:ring-emerald-500 outline-none transition-all dark:text-white"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results & Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-24 space-y-6">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div 
                  key={result.score}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`p-8 rounded-3xl border-2 shadow-xl ${severityColors[result.severity || 'normal']}`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-black uppercase tracking-widest opacity-60">Kết quả tính toán</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={shareResult}
                        className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                        title="Chia sẻ"
                      >
                        <Share2 size={18} />
                      </button>
                      <button
                        onClick={copyResult}
                        className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                        title="Sao chép"
                      >
                        {copied ? <Check size={18} /> : <Copy size={18} />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-4xl md:text-6xl font-black tracking-tighter">
                      {result.score}
                      {result.unit && <span className="text-xl md:text-2xl ml-2 font-bold opacity-60">{result.unit}</span>}
                    </div>
                    <div className="text-lg md:text-xl font-bold leading-tight">{result.interpretation}</div>
                  </div>
                  
                  {calculator.nextSteps && (
                    <div className="mt-8 pt-6 border-t border-current/10 space-y-2">
                      <div className="text-xs font-black uppercase tracking-widest opacity-60">Hướng xử trí tiếp theo</div>
                      <p className="text-sm font-medium leading-relaxed">{calculator.nextSteps}</p>
                    </div>
                  )}
                </motion.div>
              ) : (
                <div className="p-8 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-4">
                  <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-300 dark:text-slate-600">
                    <Activity size={24} />
                  </div>
                  <div className="text-slate-400 dark:text-slate-500 font-bold">Vui lòng nhập đầy đủ dữ liệu để xem kết quả</div>
                </div>
              )}
            </AnimatePresence>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 space-y-8 shadow-sm">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-400 dark:text-slate-500">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">Khi nào sử dụng</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{calculator.whenToUse}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-400 dark:text-slate-500">
                    <Info size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">Lưu ý lâm sàng</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{calculator.clinicalNotes}</p>
                  </div>
                </div>
              </div>

              {calculator.references && calculator.references.length > 0 && (
                <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 mb-4 text-slate-900 dark:text-white">
                    <BookOpen size={18} className="text-slate-400" />
                    <h3 className="font-bold text-sm uppercase tracking-wider">Tài liệu tham khảo</h3>
                  </div>
                  <ul className="space-y-3">
                    {calculator.references.map((ref, i) => (
                      <li key={i} className="text-xs text-slate-500 dark:text-slate-500 flex items-start gap-3">
                        <span className="font-bold text-slate-300 dark:text-slate-700">{i + 1}.</span>
                        <span className="italic leading-relaxed">{ref}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Result Bar */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shadow-[0_-10px_30px_rgba(0,0,0,0.1)] pb-safe"
          >
            <div className={`absolute top-0 left-0 right-0 h-1 ${result.severity === 'low' ? 'bg-emerald-500' : result.severity === 'medium' ? 'bg-amber-500' : result.severity === 'high' ? 'bg-orange-500' : result.severity === 'critical' ? 'bg-red-500' : 'bg-blue-500'}`} />
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Kết quả</div>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-slate-900 dark:text-white leading-none">{result.score}</span>
                    {result.unit && <span className="text-xs font-bold text-slate-400">{result.unit}</span>}
                  </div>
                  <div className="text-xs font-bold text-slate-500 line-clamp-1 mt-0.5">{result.interpretation}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={copyResult}
                  className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 active:scale-95 transition-all"
                  aria-label="Sao chép"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
                <button
                  onClick={shareResult}
                  className="p-3 bg-slate-900 dark:bg-emerald-600 text-white rounded-xl active:scale-95 transition-all shadow-lg"
                  aria-label="Chia sẻ"
                >
                  <Share2 size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-12 p-6 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-2xl text-xs text-red-600 dark:text-red-400 text-center italic leading-relaxed">
        Cảnh báo: VietCalc chỉ mang tính chất tham khảo dành cho nhân viên y tế. <br />
        Kết quả không thay thế cho chẩn đoán và quyết định điều trị trực tiếp của bác sĩ.
      </div>
    </div>
  );
};
