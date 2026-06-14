import React, { useState, useEffect } from "react";
import {
  BookOpen,
  MessageSquare,
  Sparkles,
  Volume2,
  ChevronDown,
  ChevronUp,
  Search,
  CheckCircle,
  XCircle,
  Info,
  Clock,
  RotateCcw,
  Languages,
  ArrowRight,
  HelpCircle,
  Award,
  BookMarked
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { tensesData, practiceQuestions, basicGreetings, TenseData, Sentence } from "./data";

export default function App() {
  // Navigation Tabs: 'lessons' | 'practice' | 'greetings' | 'conjugations'
  const [activeTab, setActiveTab ] = useState<"lessons" | "practice" | "greetings" | "conjugations">("lessons");

  // Selected Tense for reading lessons
  const [selectedTenseId, setSelectedTenseId] = useState<string>("presente");

  // Expanded sentence IDs
  const [expandedSentences, setExpandedSentences] = useState<{ [key: string]: boolean }>({
    "pres-1": true // Start with the first sentence open to show how it works naturally!
  });

  // Search input for sentences
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  // Greetings Flashcards memory state
  const [flippedCards, setFlippedCards] = useState<{ [key: number]: boolean }>({});
  const [learnedCards, setLearnedCards] = useState<{ [key: number]: boolean }>({});

  // Audio synthesis voice speed multiplier
  const [speechRate, setSpeechRate] = useState<number>(0.9);

  // Sound feedback synthesizer using standard Web Audio API (cross-browser synthesis)
  const playSoundFeedback = (isCorrect: boolean) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (isCorrect) {
        // Double happy chime (C5 -> G5)
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        osc.start();
        osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.12); // G5
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.stop(ctx.currentTime + 0.32);
      } else {
        // Sad buzzer sound
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(180, ctx.currentTime); // Low buzz
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        osc.start();
        osc.frequency.linearRampToValueAtTime(130, ctx.currentTime + 0.22);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch (e) {
      // Audio context is either blocked or unsupported, silent fallback
    }
  };

  // Speaks spanish using browser Speech Synthesis
  const speakSpanish = (text: string, rate: number = 0.9) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // Stop any pending speech
      
      // Clean string from any markup if any
      const textToSpeak = text;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = "es-ES";
      utterance.rate = rate;
      
      // Optionally find an es-ES Spanish voice if available
      const voices = window.speechSynthesis.getVoices();
      const spanishVoice = voices.find(voice => voice.lang.startsWith("es-") || voice.lang.startsWith("es_"));
      if (spanishVoice) {
        utterance.voice = spanishVoice;
      }
      
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Ձեր բրաուզերը չի աջակցում տեքստի հնչեցման ձայնային համակարգը:");
    }
  };

  // Toggle sentence explanation
  const toggleSentence = (id: string) => {
    setExpandedSentences(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Handle option choose in quiz
  const handleQuizOption = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    const mockQuestion = practiceQuestions[currentQuestionIndex];
    const correct = optionIndex === mockQuestion.correctIndex;
    
    if (correct) {
      setScore(prev => prev + 1);
    }
    playSoundFeedback(correct);
  };

  // Navigate to next question in quiz
  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    if (currentQuestionIndex < practiceQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  // Restart Quiz
  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  // Toggle Flip Card index
  const toggleFlipCard = (index: number) => {
    setFlippedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // Mark flashcard as memorized
  const toggleLearnCard = (index: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid flipping the card just because they clicked the tick
    setLearnedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // Reset all progress and state
  const handleResetAll = () => {
    setLearnedCards({});
    setFlippedCards({});
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setExpandedSentences({
      "pres-1": true
    });
    setSearchQuery("");
  };

  // Filter lessons based on search query
  const filteredTenses = tensesData.map(tense => {
    const isTenseTitleMatch = 
      tense.titleEs.toLowerCase().includes(searchQuery.toLowerCase()) || 
      tense.titleAm.toLowerCase().includes(searchQuery.toLowerCase());

    const filteredSentences = tense.sentences.filter(sent => 
      sent.es.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sent.am.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return {
      ...tense,
      sentences: filteredSentences,
      isMatch: isTenseTitleMatch || filteredSentences.length > 0
    };
  }).filter(tense => tense.isMatch);

  // Keep track of active tense object
  const activeTense = tensesData.find(t => t.id === selectedTenseId) || tensesData[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased text-[15px] selection:bg-indigo-100 pb-24">
      
      {/* Premium Header Accent */}
      <div className="h-1 bg-gradient-to-r from-indigo-600 via-violet-500 to-indigo-750 w-full" id="premium-top-accent"></div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8">
        
        {/* Navigation & Brand Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-slate-200 mb-8" id="main-header">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-indigo-50 text-indigo-700 font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 border border-indigo-100">
                <Languages className="w-3.5 h-3.5 text-indigo-600" /> Իսպաներենից Հայերեն
              </span>
              <span className="bg-slate-100 text-slate-700 font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider border border-slate-200">
                7 Ժամանակաձև
              </span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
              Aprende Español <span className="text-indigo-600 font-normal">| Իսպաներեն</span>
            </h1>
            <p className="text-slate-500 mt-1 max-w-xl text-sm leading-relaxed">
              Ինտերակտիվ ընթերցանության և խոսակցական պրակտիկայի հարթակ՝ նախատեսված հատուկ հայախոսների համար։
            </p>
          </div>

          {/* Tab Selection Navigation Bar and Reset Button Container */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3.5 w-full md:w-auto">
            <nav className="flex bg-slate-100 p-1.5 rounded-full shadow-xs border border-slate-200 w-full md:w-auto overflow-x-auto" id="nav-tabs">
              <button
                id="tab-lessons"
                onClick={() => setActiveTab("lessons")}
                className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4.5 py-2.5 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                  activeTab === "lessons"
                    ? "bg-white text-indigo-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
                }`}
              >
                <BookOpen className={`w-4 h-4 ${activeTab === "lessons" ? "text-indigo-600" : "text-slate-500"}`} />
                <span>Ընթերցում</span>
              </button>
              <button
                id="tab-practice"
                onClick={() => setActiveTab("practice")}
                className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4.5 py-2.5 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                  activeTab === "practice"
                    ? "bg-white text-indigo-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
                }`}
              >
                <MessageSquare className={`w-4 h-4 ${activeTab === "practice" ? "text-indigo-600" : "text-slate-500"}`} />
                <span>Խոսակցական Փորձ</span>
              </button>
              <button
                id="tab-greetings"
                onClick={() => setActiveTab("greetings")}
                className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4.5 py-2.5 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                  activeTab === "greetings"
                    ? "bg-white text-indigo-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
                }`}
              >
                <BookMarked className={`w-4 h-4 ${activeTab === "greetings" ? "text-indigo-600" : "text-slate-500"}`} />
                <span>Բառախաղ</span>
              </button>
              <button
                id="tab-conjugations"
                onClick={() => setActiveTab("conjugations")}
                className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4.5 py-2.5 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                  activeTab === "conjugations"
                    ? "bg-white text-indigo-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
                }`}
              >
                <Sparkles className={`w-4 h-4 ${activeTab === "conjugations" ? "text-indigo-600" : "text-slate-500"}`} />
                <span>Բայախոնարհում</span>
              </button>
            </nav>

            {/* Global Reset Progress Button */}
            <button
              onClick={handleResetAll}
              title="Մաքրել ամբողջ առաջընթացը (Сбросить весь прогресс)"
              className="flex items-center justify-center gap-1.5 px-4.5 py-2.5 rounded-full border border-slate-200 hover:border-rose-200 bg-white hover:bg-rose-50/50 text-slate-500 hover:text-rose-600 transition-all duration-200 text-xs font-bold cursor-pointer shadow-3xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Սկսել նորից (Сброс)</span>
            </button>
          </div>
        </header>

        {/* ========================================================== */}
        {/* TAB 1: READ LESSONS (Ընթերցանության Լաբ) */}
        {/* ========================================================== */}
        {activeTab === "lessons" && (
          <div className="space-y-8" id="view-reading-lab">
            
            {/* Search and Guidance Panel */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
              <div className="space-y-1">
                <h3 className="text-slate-900 font-bold text-base flex items-center gap-2">
                  <Languages className="w-4 h-4 text-indigo-600" /> Ինտերակտիվ Ընթերցանություն
                </h3>
                <p className="text-slate-550 text-sm max-w-xl leading-relaxed">
                  Կտտացրեք յուրաքանչյուր նախադասության քարտի վրա՝ անմիջապես տեսնելու համար հայերեն թարգմանությունը, բառերի բացատրությունները և լսելու ճիշտ արտասանությունը։
                </p>
              </div>

              {/* Dynamic Search Bar */}
              <div className="relative w-full md:w-72">
                <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Փնտրել բառ կամ նախադասություն..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 focus:bg-white text-slate-800 font-semibold"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-3 flex items-center text-xs text-slate-400 hover:text-slate-600 font-mono font-bold"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* Main Reading Workspace Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Tense Selection Sidebar */}
              <div className="lg:col-span-4 space-y-3">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-2 mb-1">
                  Ժամանակաձևեր (Tiempos)
                </div>
                <div className="space-y-2">
                  {tensesData.map((tense) => (
                    <button
                      key={tense.id}
                      onClick={() => {
                        setSelectedTenseId(tense.id);
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex flex-col gap-1.5 cursor-pointer relative overflow-hidden ${
                        selectedTenseId === tense.id
                          ? "bg-indigo-50 border-indigo-200 text-indigo-950 shadow-2xs"
                          : "bg-white border-slate-200 hover:border-slate-350 text-slate-700 hover:bg-slate-50/50"
                      }`}
                    >
                      {selectedTenseId === tense.id && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600"></div>
                      )}
                      <div className="flex justify-between items-center w-full">
                        <span className="font-mono text-[11px] font-bold text-indigo-600 uppercase tracking-wide">
                          {tense.titleEs}
                        </span>
                        <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full font-bold border ${
                          selectedTenseId === tense.id 
                            ? "bg-indigo-100/60 border-indigo-200 text-indigo-700" 
                            : "bg-slate-100 border-slate-200 text-slate-500"
                        }`}>
                          {tense.sentences.length} նախադ.
                        </span>
                      </div>
                      <span className="font-bold text-slate-900 text-sm">
                        {tense.titleAm}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Dynamic Sidebar Progress Widget */}
                <div className="p-4.5 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex justify-between items-center">
                    <p className="text-xs font-semibold text-slate-800">Ձեր առաջընթացը</p>
                    <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                      {Math.round((Object.keys(learnedCards).filter(k => learnedCards[Number(k)]).length / basicGreetings.length) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-2 bg-indigo-600 rounded-full transition-all duration-500" 
                      style={{ width: `${(Object.keys(learnedCards).filter(k => learnedCards[Number(k)]).length / basicGreetings.length) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    {Object.keys(learnedCards).filter(k => learnedCards[Number(k)]).length} / {basicGreetings.length} արտահայտություն
                  </p>
                </div>

              </div>

              {/* Right Column: Sentence Viewer */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Active Tense Info Section */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-50 rounded-full -mr-8 -mt-8 opacity-50 blur-xl"></div>
                  <div className="flex items-center gap-2 text-indigo-600 font-mono text-[11px] font-bold tracking-widest uppercase mb-1.5">
                    <Clock className="w-4 h-4 text-indigo-500" /> Իսպաներեն Քերականություն
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                    {activeTense.titleEs} — {activeTense.titleAm}
                  </h2>
                  <p className="text-slate-650 text-[14px] leading-relaxed mt-3 pl-3.5 border-l-2 border-indigo-600">
                    {activeTense.descriptionAm}
                  </p>
                </div>

                {/* Sentences List Header */}
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-450 tracking-wider uppercase px-2">
                  <span>Իսպաներեն տեքստ (Texto)</span>
                  <span>Սեղմեք թարգմանելու համար</span>
                </div>

                {/* Sentence Cards */}
                <div className="space-y-4">
                  {searchQuery ? (
                    // Render filtered search sentences
                    filteredTenses.length === 0 ? (
                      <div className="bg-white border border-slate-200 text-center py-12 rounded-2xl text-slate-400 shadow-2xs">
                        <Search className="w-10 h-10 mx-auto text-slate-300 mb-3" />
                        <p className="font-bold text-slate-700">Արդյունքներ չկան</p>
                        <p className="text-xs mt-1 text-slate-450">Փորձեք մուտքագրել այլ բառ (օրինակ՝ mañana, levanto, ուսապարկ)</p>
                      </div>
                    ) : (
                      filteredTenses.map((tense) => (
                        <div key={tense.id} className="space-y-3">
                          <div className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 py-1.5 px-3 rounded-md uppercase tracking-wider inline-block">
                            {tense.titleEs} — {tense.titleAm}
                          </div>
                          {tense.sentences.map((sentence) => (
                            <SentenceCard
                              key={sentence.id}
                              sentence={sentence}
                              isExpanded={!!expandedSentences[sentence.id]}
                              onToggle={() => toggleSentence(sentence.id)}
                              speakSpanish={speakSpanish}
                              speechRate={speechRate}
                              setSpeechRate={setSpeechRate}
                            />
                          ))}
                        </div>
                      ))
                    )
                  ) : (
                    // Render current active category's sentences
                    activeTense.sentences.map((sentence) => (
                      <SentenceCard
                        key={sentence.id}
                        sentence={sentence}
                        isExpanded={!!expandedSentences[sentence.id]}
                        onToggle={() => toggleSentence(sentence.id)}
                        speakSpanish={speakSpanish}
                        speechRate={speechRate}
                        setSpeechRate={setSpeechRate}
                      />
                    ))
                  )}
                </div>

                {/* Quick Pronunciation Speed Bar */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 shadow-2xs">
                  <div className="flex items-center gap-2.5 text-xs text-slate-500">
                    <Volume2 className="w-4 h-4 text-indigo-600" />
                    <span>Աուդիոյի ընթերցման արագություն՝</span>
                    <span className="font-mono bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded font-bold text-slate-700 text-[11px]">
                      {speechRate === 0.6 ? "Դանդաղ (0.6x)" : speechRate === 0.9 ? "Կանոնավոր (0.9x)" : "Արագ (1.1x)"}
                    </span>
                  </div>
                  <div className="flex gap-2.5">
                    <button
                      onClick={() => setSpeechRate(0.6)}
                      className={`px-3 py-1.5 text-xs rounded-lg border font-semibold transition-all cursor-pointer ${
                        speechRate === 0.6
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-xs"
                          : "bg-white border-slate-200 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      🐌 Դանդաղ
                    </button>
                    <button
                      onClick={() => setSpeechRate(0.9)}
                      className={`px-3 py-1.5 text-xs rounded-lg border font-semibold transition-all cursor-pointer ${
                        speechRate === 0.9
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-xs"
                          : "bg-white border-slate-200 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      🧍 Կանոնավոր
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 2: INTERACTIVE PRACTICE QUIZZES (Հաղորդակցման Պրակտիկա) */}
        {/* ========================================================== */}
        {activeTab === "practice" && (
          <div className="max-w-3xl mx-auto space-y-6" id="view-interactive-practice">
            
            {/* Header Description */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs relative overflow-hidden">
              <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-50 rounded-full -mr-8 -mt-8 opacity-50 blur-xl"></div>
              <div className="flex items-center gap-2 text-indigo-600 font-mono text-[11px] font-bold uppercase mb-1.5">
                <HelpCircle className="w-4 h-4 text-indigo-500" /> Իրադրական Թեստ-Փորձ
              </div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                Գործնական Հաղորդակցում և Երկխոսություն
              </h2>
              <p className="text-slate-650 text-sm mt-2 leading-relaxed">
                Յուրաքանչյուր հարց առաջարկում է իրական կյանքի իրավիճակ հայերենով։ Ընտրեք ճիշտ իսպաներեն թարգմանությունը և ստացեք քերականական մանրամասն բացատրություն <strong>հայերեն լեզվով</strong>:
              </p>
            </div>

            {/* Quiz Card View */}
            {!quizFinished ? (
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden">
                
                {/* Progress bar */}
                <div className="bg-slate-50/50 border-b border-slate-200 py-4 px-6 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-550 uppercase tracking-widest font-mono">
                    Հարց {currentQuestionIndex + 1} / {practiceQuestions.length}
                  </span>
                  <div className="flex gap-1.5 items-center">
                    <span className="text-semibold text-xs text-slate-500 mr-0.5">Միավորներ՝</span>
                    <span className="bg-indigo-50 border border-indigo-150 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full font-mono">
                      {score}
                    </span>
                  </div>
                </div>

                {/* Question progress indicator line */}
                <div className="w-full h-1 bg-slate-100 relative">
                  <div
                    className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-indigo-500 to-violet-600 transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / practiceQuestions.length) * 100}%` }}
                  ></div>
                </div>

                {/* Content body */}
                <div className="p-6 sm:p-8 space-y-6">
                  
                  {/* Category chip */}
                  <div className="inline-block bg-indigo-50 border border-indigo-100 text-indigo-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                    {practiceQuestions[currentQuestionIndex].category}
                  </div>

                  {/* Scenario in Armenian */}
                  <div className="space-y-2">
                    <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wide block">Իրադրությունը՝</span>
                    <p className="text-slate-900 font-bold text-[15px] bg-slate-50 py-3.5 px-4 rounded-xl border-l-4 border-indigo-500 leading-relaxed font-sans shadow-2xs">
                      {practiceQuestions[currentQuestionIndex].scenarioAm}
                    </p>
                  </div>

                  {/* Question challenge context */}
                  <div className="text-slate-700 text-sm font-semibold pl-1 font-sans">
                    {practiceQuestions[currentQuestionIndex].questionAm}
                  </div>

                  {/* Multiple choice Options list */}
                  <div className="space-y-3.5">
                    {practiceQuestions[currentQuestionIndex].options.map((option, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrectAnswer = practiceQuestions[currentQuestionIndex].correctIndex === idx;
                      
                      let cardStyle = "border-slate-200 bg-white text-slate-800 hover:border-indigo-200 hover:bg-indigo-50/10 cursor-pointer shadow-2xs";
                      
                      if (isAnswered) {
                        if (isCorrectAnswer) {
                          cardStyle = "border-emerald-500 bg-emerald-50/60 text-emerald-950 font-bold shadow-2xs";
                        } else if (isSelected) {
                          cardStyle = "border-rose-400 bg-rose-50/60 text-rose-950 shadow-2xs";
                        } else {
                          cardStyle = "border-slate-150 bg-white text-slate-400 opacity-60 pointer-events-none";
                        }
                      }

                      return (
                        <div
                          key={idx}
                          id={`quiz-option-${idx}`}
                          onClick={() => {
                            if (!isAnswered) {
                              handleQuizOption(idx);
                            }
                          }}
                          className={`w-full text-left p-4 rounded-xl border text-sm transition-all duration-200 flex items-center justify-between gap-3.5 ${cardStyle}`}
                        >
                          <div className="flex items-center gap-3.5">
                            {/* Option Number Index bubble */}
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold font-mono text-[11px] flex-shrink-0 border ${
                              isAnswered && isCorrectAnswer
                                ? "bg-emerald-600 border-emerald-600 text-white"
                                : isAnswered && isSelected
                                ? "bg-rose-500 border-rose-500 text-white"
                                : "bg-slate-100 border-slate-300 text-slate-600"
                            }`}>
                              {String.fromCharCode(65 + idx)}
                            </span>

                            <div className="font-mono text-sm leading-relaxed text-slate-900 select-text">
                              {option}
                            </div>
                          </div>

                          {/* Sound/Speaker helper */}
                          <button
                            title="Լսել արտասանությունը"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakSpanish(option, 0.9);
                            }}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-500 transition-all border border-slate-200/50 flex-shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Detailed Explanation Drawer (Reveals upon answer option selection) */}
                  <AnimatePresence>
                    {isAnswered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 space-y-2.5 mt-2 shadow-2xs"
                      >
                        <div className="flex items-center gap-2 font-bold text-indigo-900 text-[13px]">
                          <Info className="w-4 h-4 text-indigo-600" />
                          <span>Քերականական Բացատրություն (Հայերեն)</span>
                        </div>
                        <p className="text-indigo-950 text-xs sm:text-sm leading-relaxed whitespace-pre-line pl-2.5 border-l border-indigo-300">
                          {practiceQuestions[currentQuestionIndex].explanationAm}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                {/* Footer Controls */}
                <div className="bg-slate-50 border-t border-slate-200 p-4 sm:p-6 flex justify-between items-center">
                  <div className="text-xs text-slate-550 font-semibold font-sans">
                    {isAnswered ? "Անցնե՛նք հաջորդին` նոր թեմաներ սովորելու:" : "Ընտրեք 1 տարբերակ պատասխանելու համար:"}
                  </div>
                  <div>
                    {isAnswered ? (
                      <button
                        onClick={handleNextQuestion}
                        className="bg-indigo-650 hover:bg-indigo-700 text-white font-semibold text-xs py-2.5 px-5 rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                      >
                        <span>{currentQuestionIndex < practiceQuestions.length - 1 ? "Հաջորդ Հարցը" : "Ավարտել Թեստը"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        disabled
                        className="bg-slate-200 text-slate-400 font-semibold text-xs py-2.5 px-5 rounded-xl cursor-not-allowed flex items-center gap-2"
                      >
                        <span>Ընտրեք պատասխան</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

              </div>
            ) : (
              // Quiz Celebratory Finished Screen
              <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-sm">
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-600 shadow-inner">
                  <Award className="w-10 h-10" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Շնորհավորո՛ւմ ենք, Թեստն Ավարտվեց:
                  </h3>
                  <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
                    Դուք հաջողությամբ անցաք իսպաներեն հաղորդակցման բոլոր իրադրային վարժությունները:
                  </p>
                </div>

                {/* Circular Score Meter */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl py-4.5 px-6 max-w-sm mx-auto inline-block shadow-2xs">
                  <div className="text-slate-450 text-[10px] uppercase tracking-widest font-bold">Ձեր Արդյունքը</div>
                  <div className="text-4xl font-extrabold text-slate-900 mt-1 font-mono">
                    {score} <span className="text-slate-350 font-normal">/</span> {practiceQuestions.length}
                  </div>
                  <div className="text-indigo-800 bg-indigo-100 border border-indigo-200 text-xs font-bold py-1 px-3 mt-3.5 rounded-full inline-block">
                    {score === practiceQuestions.length
                      ? "🏆 Կատարյա՛լ է, իսկական իսպանախոս:"
                      : score >= 6
                      ? "👍 Հրաշալի՛ է, քերականությունը հասկացված է:"
                      : "📖 Արժե ևս մեկ անգամ կարդալ տեքստերը:"}
                  </div>
                </div>

                <div className="flex justify-center gap-4">
                  <button
                    onClick={restartQuiz}
                    className="border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold px-5 py-2.5 rounded-xl transition-all text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Սկսել կրկին</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("lessons")}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-xs flex items-center gap-2 cursor-pointer shadow-xs"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Վերադառնալ ընթերցանությանը</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 3: CONVERSATIONAL GREETINGS (Բառախաղ / Flashcards) */}
        {/* ========================================================== */}
        {activeTab === "greetings" && (
          <div className="space-y-6" id="view-greetings-flashcards">
            
            {/* Header section */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 text-left shadow-2xs relative overflow-hidden">
              <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-50 rounded-full -mr-8 -mt-8 opacity-50 blur-xl"></div>
              <div className="flex items-center gap-2 text-indigo-700 font-mono text-[11px] font-bold uppercase mb-1.5">
                <Languages className="w-4 h-4 text-indigo-600" /> Խոսակցական Գոյատևման Բառարան
              </div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                Ամենագործածական արտահայտությունները
              </h2>
              <p className="text-slate-650 text-sm mt-1.5 leading-relaxed">
                Սեղմեք իսպաներեն թղթադրամների (կարտերի) վրա՝ հայերեն թարգմանությունները բացելու համար։ Մարզե՛ք ձեր հիշողությունը և նշեք յուրացված կարտերը Tick (✓) սրբապատկերով:
              </p>
              
              {/* Local Progress widget */}
              <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-slate-150 text-xs font-semibold">
                <span className="text-slate-500">Ձեր առաջընթացը՝</span>
                <span className="font-mono bg-indigo-50 text-indigo-800 border border-indigo-100 font-extrabold px-2.5 py-0.5 rounded-md text-[11px]">
                  {Object.keys(learnedCards).filter(k => learnedCards[Number(k)]).length} / {basicGreetings.length} արտահայտություն
                </span>
                <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                  <div
                    className="bg-indigo-600 h-full transition-all duration-300"
                    style={{
                      width: `${(Object.keys(learnedCards).filter(k => learnedCards[Number(k)]).length / basicGreetings.length) * 100}%`
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Flashcards bento grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {basicGreetings.map((greet, index) => {
                const isFlipped = !!flippedCards[index];
                const isLearned = !!learnedCards[index];

                return (
                  <div
                    key={index}
                    onClick={() => toggleFlipCard(index)}
                    className={`h-40 relative rounded-2xl border transition-all duration-300 cursor-pointer shadow-2xs overflow-hidden select-none ${
                      isFlipped
                        ? "bg-indigo-50/70 border-indigo-300 transform scale-[0.99]"
                        : isLearned
                        ? "bg-emerald-50/40 border-emerald-300 hover:border-emerald-400"
                        : "bg-white hover:bg-slate-50 border-slate-200 hover:border-indigo-200"
                    }`}
                  >
                    
                    {/* Top Accent badge/bar */}
                    <div className={`h-1.5 w-full absolute top-0 ${isFlipped ? "bg-indigo-500" : isLearned ? "bg-emerald-500" : "bg-slate-200"}`}></div>

                    <div className="p-5 flex flex-col justify-between h-full items-stretch">
                      
                      {/* Card utility header */}
                      <div className="flex justify-between items-center text-[10px] text-slate-450 font-bold tracking-wider uppercase">
                        <span>{isFlipped ? "ՀԱՅԵՐԵՆ (Armenio)" : "ԻՍՊԱՆԵՐԵՆ (Español)"}</span>
                        <div className="flex gap-2.5 items-center">
                          <button
                            title={isLearned ? "Հեռացնել յուրացվածներից" : "Նշել որպես յուրացված"}
                            onClick={(e) => toggleLearnCard(index, e)}
                            className={`p-1 rounded-md transition-all cursor-pointer ${
                              isLearned
                                ? "text-emerald-700 bg-emerald-100/80 hover:bg-emerald-200/60"
                                : "hover:bg-slate-200/80 text-slate-400 hover:text-slate-600"
                            }`}
                          >
                            <CheckCircle className={`w-4 h-4 ${isLearned ? "fill-emerald-600 text-white" : ""}`} />
                          </button>
                        </div>
                      </div>

                      {/* Main Center content */}
                      <div className="text-center py-2 flex flex-col justify-center items-center flex-1">
                        {isFlipped ? (
                          <p className="text-slate-900 font-bold text-[15px] sm:text-[17px] leading-relaxed select-text font-sans">
                            {greet.am}
                          </p>
                        ) : (
                          <div className="space-y-1">
                            <p className="text-indigo-950 font-extrabold text-lg sm:text-xl tracking-tight font-sans select-text">
                              {greet.es}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Pronunciation tool tray */}
                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        <span className="text-slate-400 hover:text-indigo-600 font-sans normal-case tracking-normal">
                          {isFlipped ? "🗣️ Սեղմեք՝ տեսնելու իսպաներենը" : "💡 Սեղմեք՝ տեսնելու թարգմանությունը"}
                        </span>
                        {!isFlipped && (
                          <button
                            title="Արտասանել"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakSpanish(greet.es, 0.9);
                            }}
                            className="p-1 px-1.5 rounded-md bg-slate-100 hover:bg-indigo-50 border border-slate-200/40 text-slate-500 hover:text-indigo-600 transition-all cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                    </div>

                  </div>
                );
              })}
            </div>

            {/* Empty stats note */}
            <div className="text-center text-xs text-slate-400 font-semibold pt-4">
              * Flashcard-ների տվյալները պահպանվում են տեղում (Ակտիվ սեսիայում)։ Հիանալի միջոց է արագ կրկնելու համար:
            </div>

          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 4: VERB CONJUGATIONS (Բայախոնարհման տեղեկատու) */}
        {/* ========================================================== */}
        {activeTab === "conjugations" && (
          <div className="space-y-6" id="view-verb-conjugations">
            
            {/* Intro text */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs relative overflow-hidden">
              <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-50 rounded-full -mr-8 -mt-8 opacity-50 blur-xl"></div>
              <div className="flex items-center gap-2 text-indigo-600 font-mono text-[11px] font-bold uppercase tracking-wider mb-1.5">
                <Sparkles className="w-4 h-4 text-indigo-500" /> Իսպաներեն Բայերի Գաղտնիքը
              </div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                Կանոնավոր Բայերի Խոնարհման Սխեմաները
              </h2>
              <p className="text-slate-655 text-sm mt-1.5 leading-relaxed">
                Իսպաներենում բայերը բաժանվում են 3 հիմնական խմբերի՝ <strong>-ar</strong>, <strong>-er</strong>, և <strong>-ir</strong> վերջավորություններով: Ցանկում կարող եք տեսնել, թե ինչպես են նրանք փոխվում տարբեր ժամանակներում:
              </p>
            </div>

            {/* Carousel structure of tenses conjugation guides */}
            <div className="space-y-8">
              {tensesData.map((tense) => {
                if (!tense.conjugationGuide) return null;

                return (
                  <div key={tense.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-sm transition-all duration-200">
                    
                    {/* Header */}
                    <div className="bg-slate-50/50 border-b border-slate-200 py-4.5 px-6 flex justify-between items-center flex-wrap gap-2">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{tense.titleEs}</span>
                        <h3 className="font-extrabold text-base text-slate-900 mt-0.5">{tense.titleAm}</h3>
                      </div>
                      <span className="text-[11px] bg-indigo-50 border border-indigo-150 rounded-full font-bold px-3 py-1 text-indigo-700">
                        Խոնարհման Օրինակներ
                      </span>
                    </div>

                    {/* Tables */}
                    <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                      {tense.conjugationGuide.map((guide, gIdx) => (
                        <div key={gIdx} className="border border-slate-150 rounded-xl overflow-hidden bg-slate-50/20 hover:bg-white transition-colors duration-200 shadow-2xs">
                          
                          <div className="bg-indigo-50/50 text-indigo-950 font-bold text-xs py-2 px-3.5 border-b border-indigo-100/60 flex justify-between">
                            <span className="font-mono text-indigo-850 font-semibold">{guide.verb}</span>
                            <span className="text-slate-500 font-normal italic text-[11px]">{guide.meaning}</span>
                          </div>

                          <table className="w-full text-xs">
                            <tbody>
                              {guide.forms.map((form, fIdx) => (
                                <tr key={fIdx} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/40">
                                  <td className="py-2.5 px-3.5 text-slate-400 font-semibold w-1/3">
                                    {form.pronoun}
                                  </td>
                                  <td className="py-2.5 px-3.5 font-mono font-bold text-indigo-950 text-sm">
                                    {form.form}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>

                        </div>
                      ))}
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

// ==========================================================
// SUB-COMPONENT: SentenceCard
// ==========================================================
interface SentenceCardProps {
  key?: string;
  sentence: Sentence;
  isExpanded: boolean;
  onToggle: () => void;
  speakSpanish: (text: string, rate: number) => void;
  speechRate: number;
  setSpeechRate: (r: number) => void;
}

function SentenceCard({
  sentence,
  isExpanded,
  onToggle,
  speakSpanish,
  speechRate,
  setSpeechRate
}: SentenceCardProps) {
  return (
    <div
      onClick={onToggle}
      className={`border rounded-xl transition-all duration-300 cursor-pointer overflow-hidden shadow-2xs ${
        isExpanded
          ? "bg-white border-indigo-300 shadow-xs"
          : "bg-white hover:bg-slate-50 hover:border-indigo-200 border-slate-200"
      }`}
    >
      
      {/* Visual Main Row */}
      <div className="p-4 flex justify-between items-center gap-4">
        <div className="flex-1 space-y-1">
          {/* Spanish Statement (highlighted) */}
          <p className="font-sans font-extrabold text-[17px] sm:text-[19px] text-indigo-950 leading-relaxed tracking-tight select-text">
            {sentence.es}
          </p>
          
          {/* Quick toggle indicator */}
          {!isExpanded && (
            <p className="text-indigo-600/70 font-semibold text-[11px] flex items-center gap-1 font-sans">
              <span>💡 Տեսնել հայերեն թարգմանությունը...</span>
            </p>
          )}
        </div>

        {/* Action button tray */}
        <div className="flex items-center gap-2 flex-shrink-0">
          
          {/* Native Text-to-speech speaker button */}
          <button
            title="Լսել իսպաներեն արտասանությունը"
            onClick={(e) => {
              e.stopPropagation(); // Avoid expanding card when clicking speech
              speakSpanish(sentence.es, speechRate);
            }}
            className="p-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-100 transition-all cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-indigo-600" />
          </button>

          {/* Expanded Caret toggle element */}
          <div className="text-slate-400 p-1">
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>

        </div>
      </div>

      {/* Expanded translation content card */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-150 bg-slate-50/50 p-4 space-y-4"
            onClick={(e) => e.stopPropagation() /* Prevent collapse when clicking inner elements */}
          >
            
            {/* Armenian Translation Box */}
            <div className="bg-indigo-50/70 border border-indigo-100/80 p-3.5 rounded-xl shadow-2xs">
              <span className="text-[10px] font-bold text-indigo-800 uppercase tracking-widest block mb-0.5">
                Հայերեն Թարգմանություն
              </span>
              <p className="text-slate-950 text-[14px] sm:text-[15px] font-bold leading-relaxed select-text font-sans">
                {sentence.am}
              </p>
            </div>

            {/* Individual Word Glossary Table */}
            {sentence.vocabulary && sentence.vocabulary.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block pl-1">
                  Բառարան (Glosario)
                </span>
                
                <div className="border border-slate-200/60 rounded-xl overflow-hidden bg-white shadow-2xs">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[9px] uppercase font-bold text-slate-500 tracking-wider">
                        <th className="py-2 px-3">Իսպաներեն բառ</th>
                        <th className="py-2 px-3">Հայերեն բացատրություն</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sentence.vocabulary.map((vocab, vIdx) => (
                        <tr
                          key={vIdx}
                          className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/45"
                        >
                          <td className="py-2.5 px-3 font-mono font-bold text-indigo-950">
                            {vocab.word}
                          </td>
                          <td className="py-2.5 px-3 text-slate-800 font-sans font-semibold">
                            {vocab.translation}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

            {/* Audio Synthesis Tip */}
            <div className="flex justify-between items-center text-[10px] text-slate-450 bg-white border border-slate-200 py-2.5 px-3.5 rounded-lg flex-wrap gap-2 shadow-2xs">
              <span className="flex items-center gap-1.5 font-bold font-sans">
                <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                Ճիշտ արտասանությունը լսելու համար սեղմեք վերևի կապույտ կոճակը:
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => speakSpanish(sentence.es, 0.6)}
                  className="px-2.5 py-1 text-[10px] bg-slate-100 hover:bg-slate-200 rounded font-bold text-slate-600 cursor-pointer"
                >
                  🐌 Դանդաղ ձայնով
                </button>
                <button
                  onClick={() => speakSpanish(sentence.es, 0.9)}
                  className="px-2.5 py-1 text-[10px] bg-slate-100 hover:bg-slate-200 rounded font-bold text-slate-600 cursor-pointer"
                >
                  🧍 Կանոնավոր ձայնով
                </button>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
