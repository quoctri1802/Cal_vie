/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Search, Heart, Clock, Menu, X, ChevronRight, Stethoscope, Activity, Thermometer, Pill, Calculator as CalcIcon, Info, Sun, Moon, Filter, ArrowUpDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CALCULATORS } from './data/calculators';
import { CalculatorEngine } from './components/CalculatorEngine';
import { AIChat } from './components/AIChat';
import { Category, Specialty } from './types';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | 'All'>('All');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'recent'>('name');
  const [activeCalculatorId, setActiveCalculatorId] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('vietcalc_dark_mode');
    return saved === 'true';
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('vietcalc_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [recent, setRecent] = useState<string[]>(() => {
    const saved = localStorage.getItem('vietcalc_recent');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('vietcalc_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('vietcalc_recent', JSON.stringify(recent));
  }, [recent]);

  useEffect(() => {
    localStorage.setItem('vietcalc_dark_mode', darkMode.toString());
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const categories: { name: Category | 'All'; icon: React.ReactNode; label: string }[] = [
    { name: 'All', icon: <CalcIcon size={18} />, label: 'Tất cả' },
    { name: 'Diagnosis', icon: <Stethoscope size={18} />, label: 'Chẩn đoán' },
    { name: 'Risk Score', icon: <Activity size={18} />, label: 'Nguy cơ' },
    { name: 'Formula', icon: <Thermometer size={18} />, label: 'Công thức' },
    { name: 'Treatment', icon: <Pill size={18} />, label: 'Điều trị' },
  ];

  const specialties: { name: Specialty | 'All'; label: string }[] = [
    { name: 'All', label: 'Tất cả chuyên khoa' },
    { name: 'Cardiology', label: 'Tim mạch' },
    { name: 'Nephrology', label: 'Thận học' },
    { name: 'Gastroenterology', label: 'Tiêu hóa' },
    { name: 'Neurology', label: 'Thần kinh' },
    { name: 'Emergency', label: 'Cấp cứu' },
    { name: 'Critical Care', label: 'Hồi sức' },
    { name: 'Infectious Disease', label: 'Truyền nhiễm' },
    { name: 'Pediatrics', label: 'Nhi khoa' },
    { name: 'General', label: 'Đa khoa' },
  ];

  const filteredCalculators = useMemo(() => {
    let result = [...CALCULATORS];

    // Search filter
    if (searchQuery.trim()) {
      const keywords = searchQuery.toLowerCase().split(/\s+/).filter(k => k.length > 0);
      result = result.filter(calc => {
        const searchSpace = [
          calc.name,
          calc.nameEn,
          calc.description,
          calc.category,
          calc.specialty,
          ...(calc.tags || [])
        ].join(' ').toLowerCase();
        return keywords.every(keyword => searchSpace.includes(keyword));
      });
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(calc => calc.category === selectedCategory);
    }

    // Specialty filter
    if (selectedSpecialty !== 'All') {
      result = result.filter(calc => calc.specialty === selectedSpecialty);
    }

    // Favorites filter
    if (showFavoritesOnly) {
      result = result.filter(calc => favorites.includes(calc.id));
    }

    // Sorting
    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'recent') {
      result.sort((a, b) => {
        const indexA = recent.indexOf(a.id);
        const indexB = recent.indexOf(b.id);
        if (indexA === -1 && indexB === -1) return 0;
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });
    }

    return result;
  }, [searchQuery, selectedCategory, selectedSpecialty, showFavoritesOnly, sortBy, favorites, recent]);

  const activeCalculator = useMemo(() => 
    CALCULATORS.find(c => c.id === activeCalculatorId), 
    [activeCalculatorId]
  );

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const handleSelectCalculator = (id: string) => {
    setActiveCalculatorId(id);
    setRecent(prev => [id, ...prev.filter(r => r !== id)].slice(0, 5));
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => { setActiveCalculatorId(null); setSearchQuery(''); setSelectedCategory('All'); }}
          >
            <div className="w-8 h-8 bg-slate-900 dark:bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">V</div>
            <span className="text-xl font-black tracking-tight">VietCalc</span>
          </div>
          
          <div className="flex items-center gap-4 md:gap-6">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="hidden md:flex items-center gap-6">
              <nav className="flex items-center gap-4">
                <button className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">Về chúng tôi</button>
              </nav>
              <div className="h-4 w-px bg-slate-200 dark:bg-slate-800" />
              <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                <Heart size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {!activeCalculatorId ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Hero & Search */}
              <div className="max-w-2xl mx-auto text-center space-y-6 px-2">
                <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">
                  Công cụ hỗ trợ <br />
                  <span className="text-slate-400 dark:text-slate-500">quyết định lâm sàng.</span>
                </h1>
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-900 dark:group-focus-within:text-white transition-colors" size={20} />
                  <input
                    type="text"
                    placeholder="Tìm kiếm thang điểm..."
                    className="w-full pl-12 pr-12 py-3.5 md:py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-emerald-500 focus:border-transparent outline-none transition-all text-base md:text-lg dark:text-white"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      <X size={20} />
                    </button>
                  )}
                </div>
              </div>

              {/* Filters Section */}
              <div className="space-y-4">
                {/* Categories */}
                <div className="overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
                  <div className="flex items-center justify-start md:justify-center gap-2 min-w-max">
                    {categories.map(cat => (
                      <button
                        key={cat.name}
                        onClick={() => setSelectedCategory(cat.name)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${selectedCategory === cat.name ? 'bg-slate-900 dark:bg-emerald-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
                      >
                        {cat.icon}
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Advanced Filters */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <div className="relative">
                    <select
                      value={selectedSpecialty}
                      onChange={(e) => setSelectedSpecialty(e.target.value as Specialty | 'All')}
                      className="appearance-none pl-10 pr-8 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium focus:ring-2 focus:ring-slate-900 dark:focus:ring-emerald-500 outline-none transition-all dark:text-white"
                    >
                      {specialties.map(spec => (
                        <option key={spec.name} value={spec.name}>{spec.label}</option>
                      ))}
                    </select>
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  </div>

                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as 'name' | 'recent')}
                      className="appearance-none pl-10 pr-8 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium focus:ring-2 focus:ring-slate-900 dark:focus:ring-emerald-500 outline-none transition-all dark:text-white"
                    >
                      <option value="name">Tên (A-Z)</option>
                      <option value="recent">Gần đây nhất</option>
                    </select>
                    <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  </div>

                  <button
                    onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all ${showFavoritesOnly ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'}`}
                  >
                    <Heart size={16} className={showFavoritesOnly ? 'fill-current' : ''} />
                    Yêu thích
                  </button>
                </div>
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Calculator List */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                      {searchQuery ? `Kết quả tìm kiếm (${filteredCalculators.length})` : 'Công cụ phổ biến'}
                    </h2>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {filteredCalculators.map(calc => (
                      <motion.div
                        layout
                        key={calc.id}
                        onClick={() => handleSelectCalculator(calc.id)}
                        className="group bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-900 dark:hover:border-emerald-500 hover:shadow-xl dark:hover:shadow-emerald-900/10 transition-all cursor-pointer flex items-center justify-between"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">{calc.category}</span>
                            {favorites.includes(calc.id) && <Heart size={12} className="fill-red-500 text-red-500" />}
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-slate-900 dark:group-hover:text-emerald-400 transition-colors">{calc.name}</h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">{calc.description}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={(e) => toggleFavorite(e, calc.id)}
                            className={`p-2 rounded-full transition-colors ${favorites.includes(calc.id) ? 'text-red-500 bg-red-50 dark:bg-red-900/20' : 'text-slate-300 dark:text-slate-600 hover:text-red-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                          >
                            <Heart size={18} className={favorites.includes(calc.id) ? 'fill-current' : ''} />
                          </button>
                          <ChevronRight size={20} className="text-slate-300 dark:text-slate-600 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
                        </div>
                      </motion.div>
                    ))}
                    {filteredCalculators.length === 0 && (
                      <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400 mb-4">
                          <Search size={32} />
                        </div>
                        <h3 className="text-xl font-medium text-slate-900 dark:text-white mb-2">Không tìm thấy công cụ phù hợp</h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-6">Thử tìm kiếm với từ khóa khác hoặc xóa bộ lọc.</p>
                        <button 
                          onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                          className="px-6 py-2 bg-slate-900 dark:bg-emerald-600 text-white rounded-xl hover:bg-slate-800 dark:hover:bg-emerald-700 transition-colors"
                        >
                          Xóa tìm kiếm
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-8">
                  {/* Recent */}
                  {recent.length > 0 && (
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                      <div className="flex items-center gap-2 mb-4 text-slate-800 dark:text-slate-200">
                        <Clock size={18} />
                        <h3 className="font-bold">Gần đây</h3>
                      </div>
                      <div className="space-y-3">
                        {recent.map(id => {
                          const calc = CALCULATORS.find(c => c.id === id);
                          if (!calc) return null;
                          return (
                            <button
                              key={id}
                              onClick={() => handleSelectCalculator(id)}
                              className="w-full text-left p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700 group"
                            >
                              <div className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white">{calc.name}</div>
                              <div className="text-xs text-slate-400 dark:text-slate-500">{calc.category}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Disclaimer Card */}
                  <div className="bg-slate-900 dark:bg-emerald-900/20 rounded-2xl p-6 text-white dark:text-emerald-400 border border-transparent dark:border-emerald-900/30 shadow-lg">
                    <h3 className="font-bold mb-2 flex items-center gap-2">
                      <Info size={18} />
                      Lưu ý quan trọng
                    </h3>
                    <p className="text-sm text-slate-400 dark:text-emerald-400/70 leading-relaxed">
                      VietCalc được thiết kế để hỗ trợ nhân viên y tế. Kết quả tính toán chỉ mang tính chất tham khảo và không thay thế cho đánh giá lâm sàng chuyên sâu.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="calculator"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {activeCalculator && (
                <CalculatorEngine 
                  calculator={activeCalculator} 
                  onBack={() => setActiveCalculatorId(null)} 
                  darkMode={darkMode}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-6 h-6 bg-slate-900 dark:bg-emerald-600 rounded flex items-center justify-center text-white text-xs font-bold">V</div>
            <span className="font-bold tracking-tight dark:text-white">VietCalc</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Nền tảng hỗ trợ quyết định lâm sàng dành cho bác sĩ Việt Nam. <br />
            Phát triển bởi đội ngũ chuyên gia y tế và công nghệ.
          </p>
          <div className="text-xs text-slate-400 dark:text-slate-500 pt-4">
            © 2026 VietCalc. Mọi quyền được bảo lưu.
          </div>
        </div>
      </footer>
      {/* AI Assistant */}
      <AIChat />
    </div>
  );
}

