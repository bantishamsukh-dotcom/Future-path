/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useNavigate,
  useLocation
} from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  BookOpen, 
  Compass, 
  ClipboardCheck, 
  Phone, 
  Home as HomeIcon,
  ChevronRight,
  Star,
  ArrowRight,
  Filter,
  X,
  Code,
  Database,
  Palette,
  Stethoscope,
  TrendingUp,
  Building2,
  GraduationCap,
  Lightbulb,
  CheckCircle2
} from 'lucide-react';
import { cn } from './lib/utils';
import { CAREERS, QUIZ_QUESTIONS, Career } from './data/careers';

// --- Components ---

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Career Quiz', path: '/quiz', icon: ClipboardCheck },
    { name: 'Explore Careers', path: '/explore', icon: Compass },
    { name: 'Resources', path: '/resources', icon: BookOpen },
    { name: 'Contact', path: '/contact', icon: Phone },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-indigo-600 rounded-lg group-hover:rotate-12 transition-transform">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              FuturePath
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-indigo-600",
                  location.pathname === link.path ? "text-indigo-600" : "text-gray-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/quiz" 
              className="px-4 py-2 bg-indigo-600 text-white rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              Take Quiz
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Filter />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-indigo-50"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-indigo-50 transition-colors"
                >
                  <link.icon className="w-5 h-5 text-indigo-500" />
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative py-20 overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-100 rounded-full blur-3xl opacity-50 animate-pulse delay-1000" />
    </div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-indigo-600 uppercase bg-indigo-50 rounded-full">
          Your Journey Starts Here
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Discover Your <br />
          <span className="text-indigo-600">Future Career Path</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Explore thousands of career options, take our expert-designed interest quiz, 
          and find the perfect vocation that matches your skills and passions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/quiz"
            className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 group"
          >
            Start Career Quiz
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/explore"
            className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-bold text-lg hover:border-indigo-200 transition-all flex items-center justify-center gap-2"
          >
            Explore Careers
          </Link>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-20 relative"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { label: 'Careers Explored', value: '500+', icon: Compass },
            { label: 'Students Helped', value: '10k+', icon: GraduationCap },
            { label: 'Success Rate', value: '95%', icon: Star },
            { label: 'Resources', value: '200+', icon: BookOpen },
          ].map((stat, i) => (
            <div key={i} className="p-6 bg-white rounded-3xl shadow-sm border border-indigo-50 hover:shadow-md transition-shadow">
              <stat.icon className="w-8 h-8 text-indigo-500 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (category: string) => {
    const newAnswers = [...answers, category];
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setAnswers(newAnswers);
      setCurrentStep(currentStep + 1);
    } else {
      setAnswers(newAnswers);
      setShowResults(true);
    }
  };

  const results = useMemo(() => {
    const counts: Record<string, number> = {};
    answers.forEach(cat => counts[cat] = (counts[cat] || 0) + 1);
    return Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .map(([category, count]) => ({
        category,
        percentage: Math.round((count / answers.length) * 100)
      }));
  }, [answers]);

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 shadow-xl border border-indigo-50 text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Career Matches</h2>
          <p className="text-gray-500 mb-8">Based on your interests, here are the fields that suit you best:</p>
          
          <div className="space-y-4 mb-10">
            {results.map((res, i) => (
              <div key={res.category} className="relative">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-gray-700">{res.category}</span>
                  <span className="text-indigo-600 font-bold">{res.percentage}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${res.percentage}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full bg-indigo-600 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/explore" 
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all"
            >
              Explore {results[0].category} Careers
            </Link>
            <button 
              onClick={resetQuiz}
              className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-all"
            >
              Retake Quiz
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const progress = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold text-indigo-600">Question {currentStep + 1} of {QUIZ_QUESTIONS.length}</span>
          <span className="text-sm font-medium text-gray-400">{Math.round(progress)}% Complete</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            animate={{ width: `${progress}%` }}
            className="h-full bg-indigo-600"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-3xl p-8 shadow-xl border border-indigo-50"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">{QUIZ_QUESTIONS[currentStep].question}</h3>
          <div className="space-y-4">
            {QUIZ_QUESTIONS[currentStep].options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(option.category)}
                className="w-full text-left p-5 rounded-2xl border-2 border-gray-50 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all group flex items-center justify-between"
              >
                <span className="font-medium text-gray-700 group-hover:text-indigo-700">{option.text}</span>
                <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const Explore = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newFavorites = favorites.includes(id) 
      ? favorites.filter(f => f !== id)
      : [...favorites, id];
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const categories = ['All', 'Favorites', ...Array.from(new Set(CAREERS.map(c => c.category)))];

  const filteredCareers = CAREERS.filter(career => {
    const matchesSearch = career.title.toLowerCase().includes(search.toLowerCase()) || 
                         career.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' 
      ? true 
      : activeCategory === 'Favorites' 
        ? favorites.includes(career.id)
        : career.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'Code': return <Code />;
      case 'Database': return <Database />;
      case 'Palette': return <Palette />;
      case 'Stethoscope': return <Stethoscope />;
      case 'TrendingUp': return <TrendingUp />;
      case 'Building2': return <Building2 />;
      default: return <Compass />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex-1">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore Careers</h2>
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text"
              placeholder="Search by interest or subject..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-bold transition-all",
                activeCategory === cat 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
                  : "bg-white text-gray-600 border border-gray-100 hover:border-indigo-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCareers.map((career) => (
          <motion.div
            layout
            key={career.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group bg-white rounded-3xl p-6 shadow-sm border border-indigo-50 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
            onClick={() => setSelectedCareer(career)}
          >
            <div className="flex items-start justify-between mb-6">
              <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {getIcon(career.icon)}
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={(e) => toggleFavorite(career.id, e)}
                  className={cn(
                    "p-2 rounded-full transition-all",
                    favorites.includes(career.id) ? "bg-pink-50 text-pink-500" : "bg-gray-50 text-gray-300 hover:text-pink-400"
                  )}
                >
                  <Star className={cn("w-4 h-4", favorites.includes(career.id) && "fill-current")} />
                </button>
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                  career.difficulty === 'Easy' ? "bg-green-50 text-green-600" :
                  career.difficulty === 'Medium' ? "bg-orange-50 text-orange-600" :
                  "bg-red-50 text-red-600"
                )}>
                  {career.difficulty}
                </span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{career.title}</h3>
            <p className="text-gray-500 text-sm mb-6 line-clamp-2">{career.description}</p>
            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
              <div className="flex items-center gap-1 text-indigo-600 font-bold text-sm">
                View Details <ChevronRight className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-gray-400">{career.category}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Career Detail Modal */}
      <AnimatePresence>
        {selectedCareer && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCareer(null)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <button 
                onClick={() => setSelectedCareer(null)}
                className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 md:p-12 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-indigo-600 rounded-2xl text-white">
                    {getIcon(selectedCareer.icon)}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">{selectedCareer.title}</h2>
                    <span className="text-indigo-600 font-semibold">{selectedCareer.category}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Overview</h4>
                      <p className="text-gray-600 leading-relaxed">{selectedCareer.description}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Required Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCareer.skills.map(skill => (
                          <span key={skill} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="p-4 bg-gray-50 rounded-2xl">
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Salary Range</h4>
                      <p className="text-xl font-bold text-gray-900">{selectedCareer.salaryRange}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Study Path</h4>
                      <p className="text-gray-600 text-sm">{selectedCareer.studyPath}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Future Scope</h4>
                      <p className="text-gray-600 text-sm">{selectedCareer.futureScope}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-100">
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Real-life Examples</h4>
                  <div className="flex flex-wrap gap-4">
                    {selectedCareer.examples.map(ex => (
                      <div key={ex} className="flex items-center gap-2 text-gray-700 font-medium">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full" />
                        {ex}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Resources = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Student Resources</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-indigo-50">
        <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
          <Lightbulb className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Study Tips</h3>
        <ul className="space-y-3 text-gray-600">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
            Use active recall and spaced repetition.
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
            Break large tasks into smaller chunks.
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
            Maintain a consistent study schedule.
          </li>
        </ul>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-indigo-50">
        <div className="w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-600 mb-6">
          <BookOpen className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Career Blogs</h3>
        <div className="space-y-4">
          <a href="#" className="block group">
            <h4 className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">How to choose a major?</h4>
            <p className="text-sm text-gray-500">5 steps to finding your passion...</p>
          </a>
          <a href="#" className="block group">
            <h4 className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">The future of AI in jobs</h4>
            <p className="text-sm text-gray-500">What you need to know for 2030...</p>
          </a>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-indigo-50">
        <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-600 mb-6">
          <GraduationCap className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Certifications</h3>
        <div className="space-y-3">
          <div className="p-3 bg-gray-50 rounded-xl flex justify-between items-center">
            <span className="font-medium text-gray-700">Google Data Analytics</span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
          <div className="p-3 bg-gray-50 rounded-xl flex justify-between items-center">
            <span className="font-medium text-gray-700">AWS Cloud Practitioner</span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
          <div className="p-3 bg-gray-50 rounded-xl flex justify-between items-center">
            <span className="font-medium text-gray-700">HubSpot Marketing</span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Contact = () => (
  <div className="max-w-4xl mx-auto px-4 py-20 text-center">
    <h2 className="text-4xl font-bold text-gray-900 mb-6">Need Guidance?</h2>
    <p className="text-lg text-gray-600 mb-10">Our career counselors are here to help you navigate your future.</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="p-8 bg-white rounded-3xl border border-indigo-50 shadow-sm">
        <Phone className="w-10 h-10 text-indigo-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">Call Us</h3>
        <p className="text-gray-500">+1 (555) 123-4567</p>
      </div>
      <div className="p-8 bg-white rounded-3xl border border-indigo-50 shadow-sm">
        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">@</div>
        <h3 className="text-xl font-bold mb-2">Email Us</h3>
        <p className="text-gray-500">hello@futurepath.com</p>
      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="bg-white border-t border-indigo-50 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">FuturePath</span>
        </div>
        <div className="flex gap-8 text-sm text-gray-500 font-medium">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <Link to="/quiz" className="hover:text-indigo-600">Quiz</Link>
          <Link to="/explore" className="hover:text-indigo-600">Explore</Link>
          <Link to="/resources" className="hover:text-indigo-600">Resources</Link>
        </div>
        <p className="text-sm text-gray-400">© 2026 FuturePath. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

import { GoogleGenAI } from "@google/genai";

const AICareerSuggestion = () => {
  const [input, setInput] = useState('');
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getSuggestion = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `I am a student interested in: ${input}. Suggest 3 unique career paths for me. Format as a short list.`,
      });
      setSuggestion(response.text || "Could not generate suggestion.");
    } catch (error) {
      console.error(error);
      setSuggestion("Error connecting to AI service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[2.5rem] p-8 md:p-12 text-white mb-20">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">AI Career Assistant</h2>
        <p className="text-indigo-100 mb-8">Tell us your unique hobbies or interests, and our AI will suggest tailored career paths.</p>
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <input 
            type="text"
            placeholder="e.g., I love space, building models, and solving math problems"
            className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-white/50 transition-all"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button 
            onClick={getSuggestion}
            disabled={loading}
            className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-all disabled:opacity-50"
          >
            {loading ? "Thinking..." : "Get Suggestions"}
          </button>
        </div>
        {suggestion && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-white/10 rounded-2xl text-left border border-white/10"
          >
            <div className="prose prose-invert max-w-none">
              {suggestion.split('\n').map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const Home = () => (
  <>
    <Hero />
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AICareerSuggestion />
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Popular Career Categories</h2>
          <p className="text-gray-500">Start your journey by exploring these high-demand fields.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: 'Technology', icon: Code, color: 'text-blue-600', bg: 'bg-blue-50', desc: 'Software, Data, AI, and Cloud.' },
            { name: 'Healthcare', icon: Stethoscope, color: 'text-red-600', bg: 'bg-red-50', desc: 'Medicine, Nursing, and Research.' },
            { name: 'Business', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50', desc: 'Marketing, Finance, and Management.' },
            { name: 'Arts & Design', icon: Palette, color: 'text-purple-600', bg: 'bg-purple-50', desc: 'Graphic, Fashion, and UI/UX.' },
            { name: 'Government', icon: Building2, color: 'text-orange-600', bg: 'bg-orange-50', desc: 'Public Policy and Administration.' },
            { name: 'Education', icon: GraduationCap, color: 'text-indigo-600', bg: 'bg-indigo-50', desc: 'Teaching and Academic Research.' },
          ].map((cat, i) => (
            <Link 
              key={i} 
              to="/explore"
              className="group p-8 rounded-3xl border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", cat.bg, cat.color)}>
                <cat.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.name}</h3>
              <p className="text-gray-500 text-sm">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  </>
);
