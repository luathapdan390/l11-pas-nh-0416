/**
* @license
* SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Shield, Crown, BookOpen, Palette, Compass, Heart, HandHelping, Laugh, Send, Trophy, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- CONFIGURATION ---
const BOT_TOKEN = "8260200134:AAFlf6xMu9DAYAKWDJVoLFczYRRzWVqijnY"; // Giữ nguyên Token của thầy
const CHAT_ID = "6789535208";

interface Archetype {
 id: string;
 name: string;
 icon: React.ReactNode;
 description: string;
 color: string;
}

const ARCHETYPES: Archetype[] = [
 { id: 'warrior', name: 'Warrior', icon: <Shield className="w-8 h-8" />, description: 'Strong, determined, never gives up', color: 'bg-red-500' },
 { id: 'leader', name: 'Leader', icon: <Crown className="w-8 h-8" />, description: 'Leads, controls, guides others', color: 'bg-yellow-500' },
 { id: 'sage', name: 'Sage', icon: <BookOpen className="w-8 h-8" />, description: 'Wise, loves learning, deep understanding', color: 'bg-blue-500' },
 { id: 'creator', name: 'Creator', icon: <Palette className="w-8 h-8" />, description: 'Creative, rich imagination', color: 'bg-purple-500' },
 { id: 'explorer', name: 'Explorer', icon: <Compass className="w-8 h-8" />, description: 'Loves exploring, curious, values experiences', color: 'bg-green-500' },
 { id: 'lover', name: 'Lover', icon: <Heart className="w-8 h-8" />, description: 'Emotional, connection, values relationships', color: 'bg-pink-500' },
 { id: 'caregiver', name: 'Caregiver', icon: <HandHelping className="w-8 h-8" />, description: 'Caring, helpful, looks after others', color: 'bg-orange-500' },
 { id: 'jester', name: 'Jester', icon: <Laugh className="w-8 h-8" />, description: 'Humorous, fun, makes everyone laugh', color: 'bg-indigo-500' },
];

interface Question {
  id: number;
  statement: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

interface Passage {
  id: string;
  title: string;
  text: string;
  questions: Question[];
}

const readingData: Passage[] = [
  {
    id: "P1",
    title: "PASSAGE 1: MEXICO CITY",
    text: "Mexico City is growing quickly. In 1970, the city had about 9 million people. Now it has over 17 million. All these people are causing problems for the city. There are not enough jobs. Also, there is not enough housing. Large families have to live together in small homes. Many homes do not have water. They also do not have bathrooms or electricity. The Mexican government is worried about all these problems. It is working hard to make life better in the city.\n\nWhy is Mexico City growing so fast? Where are all these people coming from? They are coming to the city from the country. Life is hard on the farms in Mexico. Most people on farms have to live a very simple life. They have no extra money for modern things. People think life in the city must be better. So they leave their farms and move to Mexico City.\n\nAll around the world, large cities have the same problems. One of them is air pollution. Mexico City has bad air. It is dirty and unhealthy. Cars are one reason for the dirty air. Many Mexicans now own their own cars and drive in the city. The factories in the area also cause air pollution. These factories put a lot of smoke into the air. It is not easy to clean up the air in a large city. The government has to make new laws, and everyone has to help.",
    questions: [
      { 
        id: 26, 
        statement: "Now, the Mexico's population is …..", 
        options: ["nearly twice as many as one in 1970", "more than half of one in 1970", "less than twice in 1970", "less than in 1970"], 
        answerIndex: 0, 
        explanation: "1970: 9 million. Now: over 17 million (nearly 18 = twice as many)." 
      },
      { 
        id: 27, 
        statement: "Based on the text, why do many farmers choose to move to Mexico City?", 
        options: ["They want to contribute to the city's growth.", "They are attracted by the city's rich history.", "They believe they can have a more comfortable life and better opportunities in the city.", "They are forced by the government to migrate to urban areas."], 
        answerIndex: 2, 
        explanation: "Text says: 'People think life in the city must be better. So they leave their farms...'" 
      },
      { 
        id: 28, 
        statement: "Why are cars a reason for air pollution?", 
        options: ["Mexico City has bad air.", "Many Mexicans have their own cars and drive in the city now.", "Factories put a lot of smoke into the air.", "Price of cars is cheap."], 
        answerIndex: 1, 
        explanation: "Text says: 'Cars are one reason for the dirty air. Many Mexicans now own their own cars and drive in the city.'" 
      },
      { 
        id: 29, 
        statement: "What do government have to do to make air cleaner?", 
        options: ["Increase in car tax", "Making new laws", "Forcing factories to stop putting smoke into air", "Ban driving in the city"], 
        answerIndex: 1, 
        explanation: "Text says: 'The government has to make new laws, and everyone has to help.'" 
      },
      { 
        id: 30, 
        statement: "Which statement best summarizes the main idea of the text?", 
        options: ["Mexico City has a rich history that attracts tourists from all over the world.", "Mexico City's rapid population growth has resulted in various challenges, including housing shortages, job scarcity, and increased air pollution.", "The majority of Mexicans prefer living in rural areas due to the simplicity of life.", "The main issue in Mexico City is the increase in private vehicle ownership."], 
        answerIndex: 1, 
        explanation: "The text discusses population growth (from 9 to 17m) and the resulting problems: lack of jobs/housing, slums, and air pollution from cars/factories." 
      }
    ]
  },
  {
    id: "P2",
    title: "PASSAGE 2: WORLD'S POPULATION",
    text: "The population of the world has increased more in modern times than in all other ages of history combined. World population totaled about 500 million in 1650. It doubled in the period from 1650-1850. Today the population is more than five billion. Estimates based on research by the United Nations indicate that it will more than double in the twenty-five years between 1975 and the year 2000, reaching seven billion by the turn of the century.\n\nNo one knows the limits of population that the earth can support. Thomas Malthus, an English economist, developed a theory that became widely accepted in the nineteenth century. He suggested that because world population tended to increase more rapidly than the food supply, a continual strain was exerted upon available resources. Malthus cited wars, famines, epidemics, and other disasters as the usual limitations of population growth.\n\nWith recent advances in science and technology, including improved agricultural methods and great strides in medicine, some of the limiting factors in population growth have been lessened, with obvious results. International organizations have recommended programs to encourage general economic development in target areas along with a decrease in birth rates to effect a lasting solution.",
    questions: [
      { 
        id: 31, 
        statement: "The title below that best expresses the ideas in this passage is ....", 
        options: ["Thomas Malthus' Theory", "The United Nations' Estimate.", "Limiting Factors in Population Growth.", "A brief history of Population and Overpopulation."], 
        answerIndex: 3, 
        explanation: "The passage covers historical growth (1650 to 2000), Malthus' historical theory on limits, and modern solutions. It's a brief history of population trends." 
      },
      { 
        id: 32, 
        statement: "According to this passage, by the year 2000 the earth's population should exceed the present figure by how much?", 
        options: ["500 million", "Five million", "Two billion", "Seven billion"], 
        answerIndex: 2, 
        explanation: "Text says: 'Today the population is more than five billion... reaching seven billion by the turn of the century.' 7 billion - 5 billion = 2 billion exceed." 
      },
      { 
        id: 33, 
        statement: "Who was Thomas Malthus?", 
        options: ["A scientist", "A doctor of medicine", "An economist", "A United Nations representative"], 
        answerIndex: 2, 
        explanation: "Text says: 'Thomas Malthus, an English economist...'" 
      },
      { 
        id: 34, 
        statement: "According to the passage, why has overpopulation been caused?", 
        options: ["Improved technology", "Disaster", "Scarcity", "Precaution"], 
        answerIndex: 0, 
        explanation: "Text says: 'With recent advances in science and technology... some of the limiting factors in population growth have been lessened, with obvious results.'" 
      },
      { 
        id: 35, 
        statement: "What do most experts recommend in order to solve problems of overpopulation?", 
        options: ["Famine and epidemic", "Medical advance and improved agricultural methods", "Economic development and a decline in the birth rate", "Conservation of available resources"], 
        answerIndex: 2, 
        explanation: "Text says: 'International organizations have recommended programs to encourage general economic development... along with a decrease in birth rates...'" 
      }
    ]
  },
  {
    id: "P3",
    title: "PASSAGE 3: URBANIZATION",
    text: "Urbanization is the process where more and more people leave the countryside to live in cities. This movement is happening very fast in many developing countries. People move to the city because they believe that big cities offer better job opportunities, better education for their children, and more modern healthcare services. They hope for a brighter future that they cannot find in their small villages.\n\nHowever, this rapid growth of the city population leads to several serious problems. One of the most visible issues is the appearance of slums. These are crowded areas where people live in poor-quality houses without basic services like clean water, electricity, or proper waste systems. Because too many people arrive at the same time, the city cannot build enough apartments or houses for everyone.\n\nTraffic congestion is another big headache. As the population grows, the number of motorbikes and cars on the streets increases. In cities like Bangkok, Jakarta, or Hanoi, people often spend hours stuck in traffic every day. This not only wastes time but also causes massive air pollution from exhaust fumes. Furthermore, the high demand for jobs means that many people cannot find stable work, leading to an increase in poverty and social evils.\n\nTo solve these problems, governments are trying to develop rural areas so that people don't feel the need to move to big cities. They are also investing in public transport like buses and trains to reduce traffic jams. Urban planning is essential to ensure that cities remain livable places for everyone in the future.",
    questions: [
      { 
        id: 36, 
        statement: "According to the passage, why do people move to the city?", 
        options: ["Because they want to avoid modern healthcare services.", "Because they believe cities provide better jobs and education.", "Because the countryside is becoming too crowded.", "Because they prefer the noisy life in the city."], 
        answerIndex: 1, 
        explanation: "Text says: 'People move to the city because they believe that big cities offer better job opportunities, better education...'" 
      },
      { 
        id: 37, 
        statement: "The word 'slums' in paragraph 2 is closest in meaning to ________.", 
        options: ["modern apartment buildings", "wealthy neighborhoods", "poor and crowded residential areas", "industrial zones"], 
        answerIndex: 2, 
        explanation: "Text describes slums as: 'crowded areas where people live in poor-quality houses without basic services...'" 
      },
      { 
        id: 38, 
        statement: "What is NOT mentioned as a problem caused by rapid urbanization?", 
        options: ["Lack of basic services like clean water.", "Traffic jams that waste time.", "Shortage of housing for newcomers.", "A decrease in the number of private vehicles."], 
        answerIndex: 3, 
        explanation: "The text mentions an INCREASE in vehicles, not a decrease." 
      },
      { 
        id: 39, 
        statement: "According to paragraph 4, what is one solution to the problems of urbanization?", 
        options: ["Encouraging more people to move to big cities.", "Building more factories in the city center.", "Developing rural areas to keep people in their hometowns.", "Stopping all public transport projects."], 
        answerIndex: 2, 
        explanation: "Text says: 'governments are trying to develop rural areas so that people don't feel the need to move to big cities.'" 
      },
      { 
        id: 40, 
        statement: "Which statement best summarizes the main idea of the text?", 
        options: ["Urbanization brings many benefits to people in the countryside.", "Rapid urbanization creates various challenges that require effective management and planning.", "Traffic congestion is the only major problem in modern cities today.", "Governments should ignore rural development to focus on big cities."], 
        answerIndex: 1, 
        explanation: "The text outlines the causes of urbanization, its major problems (slums, traffic, poverty), and solutions (rural development, urban planning)." 
      }
    ]
  }
];

type AppState = 'WELCOME' | 'QUIZ' | 'COMPLETION' | 'SUBMITTED';

export default function App() {
 const [state, setState] = useState<AppState>('WELCOME');
 const [name, setName] = useState('');
 const [selectedArchetype, setSelectedArchetype] = useState<Archetype | null>(null);
 const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
 const [isSubmitting, setIsSubmitting] = useState(false);
 const [error, setError] = useState<string | null>(null);
 const [finalResults, setFinalResults] = useState<{ correct: number; total: number } | null>(null);
 const [currentPassageIndex, setCurrentPassageIndex] = useState(0);
 const [timeLeft, setTimeLeft] = useState(45 * 60); // 45 minutes

 const containerRef = useRef<HTMLDivElement>(null);
 const hasSubmittedRef = useRef(false);

 // --- TIMER LOGIC ---
 useEffect(() => {
  let timer: NodeJS.Timeout;
  if (state === 'QUIZ' && timeLeft > 0) {
    timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
  } else if (timeLeft === 0 && state === 'QUIZ') {
    alert("TIME IS UP! Auto-submitting your test.");
    calculateResults();
  }
  return () => clearInterval(timer);
}, [state, timeLeft]);

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

 // --- FULLSCREEN LOGIC ---
 useEffect(() => {
   const handleFullscreenChange = () => {
     if (!document.fullscreenElement && state === 'QUIZ') {
       alert("You exited full-screen. The quiz has been reset for security.");
       resetQuiz();
     }
   };

   document.addEventListener('fullscreenchange', handleFullscreenChange);
   return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
 }, [state]);

 const resetQuiz = async () => {
   // Exit fullscreen securely before resetting state
   if (document.fullscreenElement) {
     try {
       await document.exitFullscreen();
     } catch (err) {
       console.error("Failed to exit fullscreen", err);
     }
   }
   
   setState('WELCOME');
   setUserAnswers({});
   setFinalResults(null);
   setCurrentPassageIndex(0);
   setTimeLeft(45 * 60);
 };

 const startQuiz = async () => {
   if (!name.trim() || !selectedArchetype) {
     setError("Please enter your name and select an archetype.");
     return;
   }
   setError(null);

   try {
     if (containerRef.current) {
       await containerRef.current.requestFullscreen();
     }
     setState('QUIZ');
   } catch (err) {
     console.error("Fullscreen request failed", err);
     setState('QUIZ');
   }
 };

 const handleAnswerSelect = (questionId: number, answerIdx: number) => {
   setUserAnswers(prev => ({ ...prev, [questionId]: answerIdx }));
 };

 const calculateResults = () => {
   let correctCount = 0;
   readingData.forEach(passage => {
     passage.questions.forEach(q => {
        if (userAnswers[q.id] === q.answerIndex) {
          correctCount++;
        }
     });
   });

   setFinalResults({ correct: correctCount, total: 15 });
   setState('COMPLETION');
  
   confetti({
     particleCount: 150,
     spread: 70,
     origin: { y: 0.6 }
   });
 };

 const submitToTelegram = async () => {
   if (!finalResults || isSubmitting) return;
   setIsSubmitting(true);

   const message = `📖 READING MCQ TEST Submitted!
Name: ${name}
Archetype: ${selectedArchetype?.name}
Score: ${finalResults.correct}/${finalResults.total}
Time Remaining: ${formatTime(timeLeft)}`;

   try {
     await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({
         chat_id: CHAT_ID,
         text: message,
       }),
     });
     setState('SUBMITTED');
   } catch (err) {
     console.error("Telegram submission failed", err);
     setError("Failed to submit results to Telegram. Please check configuration.");
   } finally {
     setIsSubmitting(false);
   }
 };

 useEffect(() => {
   if (state === 'COMPLETION' && !hasSubmittedRef.current) {
     hasSubmittedRef.current = true;
     submitToTelegram();
   }
   if (state === 'WELCOME') {
     hasSubmittedRef.current = false;
   }
 }, [state, finalResults]);

 const currentPassage = readingData[currentPassageIndex];
 const getLetter = (index: number) => String.fromCharCode(65 + index); // 0 -> A, 1 -> B...

 return (
   <div ref={containerRef} className="min-h-screen bg-app-bg text-app-text-main font-app-sans selection:bg-app-accent/30 overflow-hidden flex flex-col items-center justify-center p-4">
     <AnimatePresence mode="wait">
       {state === 'WELCOME' && (
         <motion.div
           key="welcome"
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, scale: 0.95 }}
           className="w-full max-w-4xl bg-app-surface p-8 rounded-3xl border border-app-border shadow-2xl"
         >
           <div className="text-center mb-8">
             <div className="inline-flex items-center justify-center p-3 bg-app-accent/10 text-app-accent rounded-full mb-4 border border-app-accent/20">
               <BookOpen size={32} />
             </div>
             <h1 className="text-4xl font-black text-app-text-main mb-2 uppercase tracking-tight">
               ENGLISH 11: READING COMPREHENSION
             </h1>
             <p className="text-app-accent-light font-bold uppercase tracking-widest text-sm">Passage 1, 2, 3 | Multiple Choice Format</p>
           </div>

           <div className="bg-app-bg p-6 rounded-2xl border border-app-accent/30 mb-8">
              <h3 className="text-app-accent font-black text-xl mb-4 uppercase flex items-center gap-2">
                <Shield size={20} /> LỜI THỀ KỶ LUẬT CỦA THẦY TRƯỜNG
              </h3>
              <p className="text-app-text-main/80 text-sm leading-relaxed mb-4 italic">
                "Bài đọc hiểu đòi hỏi khả năng Skimming (đọc lướt lấy ý chính) và Scanning (đọc quét tìm từ khóa). Đừng dùng suy luận cá nhân, mọi đáp án đều phải dựa trên Evidence (bằng chứng) nằm trong văn bản."
              </p>
              <div className="bg-app-accent/10 p-4 rounded-xl border-l-4 border-app-accent">
                <p className="text-app-accent-light text-xs uppercase font-bold mb-1">Luật làm bài:</p>
                <p className="text-app-accent-light/80 text-sm">Hệ thống sẽ khóa màn hình. Nếu em thoát Full-screen, bài kiểm tra sẽ tự động bị Hủy. Hãy phân bổ thời gian hợp lý cho cả 3 Passage (45 phút).</p>
              </div>
           </div>

           <div className="space-y-8">
             <div className="max-w-md mx-auto">
               <label className="block text-sm font-medium text-app-text-dim mb-2 uppercase tracking-wider">Xác nhận Chữ ký (Nhập Tên)</label>
               <input
                 type="text"
                 value={name}
                 onChange={(e) => setName(e.target.value)}
                 placeholder="Ký và ghi rõ họ tên..."
                 className="w-full bg-app-bg border border-app-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-app-accent transition-all font-app-mono"
               />
             </div>

             <div>
               <label className="block text-sm font-medium text-app-text-dim mb-4 uppercase tracking-wider text-center">Select Your Archetype</label>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                 {ARCHETYPES.map((arch) => (
                   <button
                     key={arch.id}
                     onClick={() => setSelectedArchetype(arch)}
                     className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all text-center group ${
                       selectedArchetype?.id === arch.id
                         ? 'border-app-accent bg-app-accent/20'
                         : 'border-app-border bg-app-surface/50 hover:bg-app-surface'
                     }`}
                   >
                     <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-transform group-hover:scale-110 ${arch.color} bg-opacity-20 text-app-text-main`}>
                       {arch.icon}
                     </div>
                     <h4 className="font-bold text-lg mb-1">{arch.name}</h4>
                     <p className="text-xs text-app-text-dim leading-tight">{arch.description}</p>
                   </button>
                 ))}
               </div>
             </div>

             {error && (
               <div className="flex items-center justify-center gap-2 text-app-red text-sm bg-app-red/10 p-3 rounded-lg border border-app-red/20 max-w-md mx-auto">
                 <AlertCircle size={16} />
                 <span>{error}</span>
               </div>
             )}

             <div className="max-w-md mx-auto">
               <button
                 onClick={startQuiz}
                 className="w-full bg-app-accent hover:bg-app-accent-light py-4 rounded-xl font-black text-lg shadow-lg shadow-app-accent/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-white"
               >
                 {selectedArchetype ? `Bắt đầu làm bài (${selectedArchetype.name})` : 'CHOOSE AN ARCHETYPE'}
               </button>
             </div>
           </div>
         </motion.div>
       )}

       {state === 'QUIZ' && (
         <motion.div
           key="quiz"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="w-full max-w-7xl flex flex-col h-full max-h-[98vh]"
         >
           {/* Header */}
           <div className="h-[70px] flex items-center justify-between mb-4 bg-app-bg px-10 border-b border-app-border shrink-0">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 bg-app-accent rounded-lg flex items-center justify-center font-bold text-white shrink-0">
                 {selectedArchetype?.icon || 'R'}
               </div>
               <div className="font-extrabold tracking-widest text-[14px] uppercase text-app-accent-light">
                 Reading Mastery / Exam v.2
               </div>
             </div>
             
             {/* Timer */}
             <div className={`flex items-center gap-3 px-4 py-1 rounded-lg border font-app-mono text-2xl font-bold ${timeLeft < 300 ? 'bg-app-red/10 text-app-red border-app-red/30 animate-pulse' : 'bg-app-red/5 text-app-red border-app-red/20'}`}>
                {formatTime(timeLeft)}
             </div>

             <div className="flex gap-2">
               {readingData.map((_, idx) => (
                 <button
                   key={idx}
                   onClick={() => setCurrentPassageIndex(idx)}
                   className={`px-3 py-1.5 rounded-lg font-bold text-[10px] uppercase tracking-widest transition-colors border ${
                     currentPassageIndex === idx 
                      ? 'bg-app-accent text-white border-app-accent' 
                      : 'bg-app-bg text-app-text-dim border-app-border hover:bg-app-surface'
                   }`}
                 >
                   Passage {idx + 1}
                 </button>
               ))}
             </div>
           </div>

           {/* Split Screen Layout */}
           <div className="flex-1 flex gap-0 min-h-0 border-x border-app-border">
              {/* Left Column: Reading Text */}
              <div className="w-1/2 border-r border-app-border flex flex-col overflow-hidden">
                 <div className="bg-app-surface p-5 px-10 border-b border-app-border shrink-0">
                    <div className="text-[10px] font-bold uppercase tracking-[2px] text-app-text-dim mb-1">Resource Passage {currentPassageIndex + 1}</div>
                    <h2 className="font-extrabold text-xl text-white uppercase">{currentPassage.title}</h2>
                 </div>
                 <div className="p-10 overflow-y-auto custom-scrollbar flex-1 text-app-text-main/90 leading-relaxed text-lg whitespace-pre-wrap font-app-serif">
                    {currentPassage.text}
                 </div>
              </div>

              {/* Right Column: Questions */}
              <div className="w-1/2 flex flex-col overflow-hidden">
                 <div className="bg-app-surface p-5 px-10 border-b border-app-border shrink-0">
                    <div className="text-[10px] font-bold uppercase tracking-[2px] text-app-text-dim mb-1">Multiple Choice Assessment</div>
                    <h2 className="font-extrabold text-xl text-white uppercase">Critical Analysis</h2>
                 </div>
                 <div className="p-10 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                    {currentPassage.questions.map((q) => (
                      <div key={q.id} className="bg-app-surface p-6 rounded-xl border border-app-border">
                        <div className="flex gap-3 mb-4">
                          <span className="font-app-mono text-app-accent-light font-bold">{q.id}.</span> 
                          <p className="text-[15px] text-white font-semibold leading-relaxed">
                            {q.statement}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = userAnswers[q.id] === optIdx;
                            return (
                              <button
                                key={optIdx}
                                onClick={() => handleAnswerSelect(q.id, optIdx)}
                                className={`text-left p-3 px-4 rounded-lg text-sm font-medium transition-all border flex items-center gap-3 ${
                                  isSelected
                                    ? 'bg-app-accent/10 border-app-accent text-app-accent-light' 
                                    : 'bg-app-bg border-app-border text-app-text-dim hover:border-app-text-dim'
                                }`}
                              >
                                <span className="font-extrabold text-[12px] opacity-50 shrink-0">
                                  {getLetter(optIdx)}
                                </span> 
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* Submit Button Area (Footer Style) */}
           <div className="h-[80px] px-10 border-t border-app-border bg-app-bg flex items-center justify-between shrink-0">
             <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedArchetype?.color?.replace('bg-', 'border-') || 'border-app-accent'} ${selectedArchetype?.color?.replace('bg-', 'bg-') || 'bg-app-accent'}/10 ${selectedArchetype?.color?.replace('bg-', 'text-') || 'text-app-accent'}`}>
                  {selectedArchetype?.icon || <Shield size={20} />}
                </div>
                <div className="user-info">
                   <h4 className="font-bold text-[14px] leading-tight text-white">{name || 'Guest User'}</h4>
                   <p className="text-[11px] text-app-text-dim uppercase tracking-wider">Archetype: {selectedArchetype?.name || 'Unknown'}</p>
                </div>
             </div>

             <div className="flex-1 max-w-[300px] h-1.5 bg-app-surface rounded-full mx-10 relative">
                <div className="absolute top-[-18px] left-0 text-[10px] text-app-text-dim font-bold uppercase">Completion: {Object.keys(userAnswers).length}/15 Questions</div>
                <div 
                  className="h-full bg-app-accent rounded-full transition-all duration-500 shadow-[0_0_10px_var(--color-app-accent)]" 
                  style={{ width: `${(Object.keys(userAnswers).length / 15) * 100}%` }}
                ></div>
             </div>

             <button
               onClick={() => {
                 if(Object.keys(userAnswers).length < 15) {
                   if(window.confirm("You have unanswered questions. Are you sure you want to submit?")) calculateResults();
                 } else {
                   calculateResults();
                 }
               }}
               className="bg-app-green hover:opacity-90 px-8 py-3 rounded-lg font-extrabold text-sm text-white transition-all active:scale-95 uppercase tracking-widest cursor-pointer border-none"
             >
               Submit Mission
             </button>
           </div>
         </motion.div>
       )}

       {(state === 'COMPLETION' || state === 'SUBMITTED') && (
         <motion.div
           key="completion"
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="w-full max-w-6xl flex flex-col h-full max-h-[95vh]"
         >
           {/* Results Header */}
           <div className="text-center mb-6 shrink-0">
             <div className="w-16 h-16 bg-app-accent/20 text-app-accent rounded-full flex items-center justify-center mx-auto mb-4">
               <Trophy size={32} />
             </div>
             <h1 className="text-3xl font-black tracking-tight mb-2 uppercase text-white">Mission Accomplished, {name}!</h1>
             <div className="flex items-center justify-center gap-4">
               <span className="text-2xl font-app-mono bg-app-accent/20 px-6 py-2 rounded-full border border-app-accent/30 text-app-accent-light font-bold">
                 SCORE: {finalResults?.correct}/{finalResults?.total}
               </span>
             </div>
           </div>

           {/* Post-Action Report (Teacher's Answer Key) */}
           <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar bg-app-surface p-8 rounded-3xl border border-app-border shadow-2xl">
             <h2 className="text-2xl font-black text-center mb-8 text-app-accent-light uppercase tracking-widest border-b border-app-border pb-4">
               KẾT QUẢ CHI TIẾT
             </h2>

             <div className="space-y-12">
               {readingData.map((passage) => (
                 <div key={passage.id}>
                   <h3 className="text-xl font-black text-app-accent mb-4 uppercase">{passage.title}</h3>
                   <div className="grid grid-cols-1 gap-4">
                     {passage.questions.map((q) => {
                       const userAnswerIdx = userAnswers[q.id];
                       const isCorrect = userAnswerIdx === q.answerIndex;

                       return (
                         <div key={q.id} className="bg-app-bg p-6 rounded-2xl border border-app-border relative overflow-hidden">
                           {/* Correct/Incorrect Indicator Line */}
                           <div className={`absolute left-0 top-0 bottom-0 w-1 ${isCorrect ? 'bg-app-green' : 'bg-app-red'}`}></div>
                           
                           <div className="flex flex-col md:flex-row gap-6 mb-4">
                             <div className="flex-1">
                               <p className="text-sm text-app-text-main/90 font-medium leading-relaxed mb-3">
                                 <span className="text-app-text-dim font-bold mr-2">{q.id}.</span> 
                                 {q.statement}
                               </p>
                               <div className="flex flex-col gap-2 font-app-mono text-sm mt-2">
                                 <div className="flex gap-2">
                                    <span className="text-app-text-dim w-24 shrink-0">Your Ans:</span>
                                    {userAnswerIdx !== undefined ? (
                                      <span className={isCorrect ? 'text-app-green font-bold' : 'text-app-red line-through'}>
                                        {getLetter(userAnswerIdx)}. {q.options[userAnswerIdx]}
                                      </span>
                                    ) : (
                                      <span className="text-app-text-dim opacity-50">Skipped</span>
                                    )}
                                 </div>
                                 
                                 <div className="flex gap-2">
                                    <span className="text-app-text-dim w-24 shrink-0">Status:</span>
                                    <span className={isCorrect ? 'text-app-green font-bold' : 'text-app-red font-bold'}>
                                      {isCorrect ? 'ĐÚNG' : 'SAI'}
                                    </span>
                                 </div>
                               </div>
                             </div>
                             
                             <div className="shrink-0 flex items-center">
                               {isCorrect ? (
                                 <span className="flex items-center justify-center w-10 h-10 bg-app-green/10 text-app-green rounded-full border border-app-green/20">
                                   <CheckCircle2 size={24} />
                                 </span>
                               ) : (
                                 <span className="flex items-center justify-center w-10 h-10 bg-app-red/10 text-app-red rounded-full border border-app-red/20">
                                   <AlertCircle size={24} />
                                 </span>
                               )}
                             </div>
                           </div>
                         </div>
                       );
                     })}
                   </div>
                 </div>
               ))}
             </div>

             <div className="mt-8 flex justify-center gap-4 shrink-0">
               <button
                 onClick={resetQuiz}
                 className="bg-white/10 hover:bg-white/20 px-8 py-3 rounded-xl text-white font-black transition-all uppercase tracking-widest border-none cursor-pointer"
               >
                 LÀM LẠI BÀI (RESTART)
               </button>
             </div>
           </div>
         </motion.div>
       )}
     </AnimatePresence>

     <style>{`
       .custom-scrollbar::-webkit-scrollbar {
         width: 6px;
       }
       .custom-scrollbar::-webkit-scrollbar-track {
         background: rgba(255, 255, 255, 0.02);
         border-radius: 10px;
       }
       .custom-scrollbar::-webkit-scrollbar-thumb {
         background: var(--color-app-accent);
         opacity: 0.3;
         border-radius: 10px;
       }
       .custom-scrollbar::-webkit-scrollbar-thumb:hover {
         background: var(--color-app-accent-light);
       }
     `}</style>
   </div>
 );
}
