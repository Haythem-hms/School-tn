import React, { useState, useEffect } from 'react';
// تأكد من وجود الصورة في مسار src/assets/background.jpg
import schoolBackground from './assets/background.jpg';

const yearLabels = {
  1: "الأولى ابتدائي",
  2: "الثانية ابتدائي",
  3: "الثالثة ابتدائي",
  4: "الرابعة ابتدائي",
  5: "الخامسة ابتدائي",
  6: "السادسة ابتدائي"
};

const questionsByYear = {
  1: [
    { q: "رأيت تلميذًا يرمي الأوساخ في القسم، ماذا تفعل؟", options: [{ t: "أضع الأوساخ في السلة", p: 1 }, { t: "لا أفعل شيئًا", p: 0.5 }, { t: "أرمي مثله", p: 0 }] },
    { q: "المعلم يشرح الدرس، ماذا تفعل؟", options: [{ t: "أستمع جيدًا", p: 1 }, { t: "أنظر فقط دون تركيز", p: 0.5 }, { t: "أتشوش وأتكلم", p: 0 }] },
    { q: "زميلك سقط في الساحة، ماذا تفعل؟", options: [{ t: "أساعده", p: 1 }, { t: "أبتعد فقط", p: 0.5 }, { t: "أضحك عليه", p: 0 }] },
    { q: "وجدت قلمًا ليس لك، ماذا تفعل؟", options: [{ t: "أرجعه لصاحبه", p: 1 }, { t: "أتركه في مكانه", p: 0.5 }, { t: "أحتفظ به", p: 0 }] }
  ],
  2: [
    { q: "كسرت أداة في القسم، ماذا تفعل؟", options: [{ t: "أقول الحقيقة", p: 1 }, { t: "أسكت", p: 0.5 }, { t: "أنكر", p: 0 }] },
    { q: "زميلك لا يفهم الدرس، ماذا تفعل؟", options: [{ t: "أساعده", p: 1 }, { t: "أطلب من غيري مساعدته", p: 0.5 }, { t: "أتجاهله", p: 0 }] },
    { q: "زميلك يتكلم، ماذا تفعل؟", options: [{ t: "أستمع له", p: 1 }, { t: "لا أهتم", p: 0.5 }, { t: "أقاطعه", p: 0 }] },
    { q: "أثناء اللعب، ماذا تفعل؟", options: [{ t: "أشارك الجميع", p: 1 }, { t: "أراقب فقط", p: 0.5 }, { t: "ألعب وحدي دائمًا", p: 0 }] }
  ],
  3: [
    { q: "طلب منكم الأستاذ إنجاز عمل، ماذا تفعل؟", options: [{ t: "أشارك بفعالية", p: 1 }, { t: "أساعد قليلاً", p: 0.5 }, { t: "أترك غيري يعمل", p: 0 }] },
    { q: "رأيت تلميذًا يُسخر منه، ماذا تفعل؟", options: [{ t: "أدافع عنه", p: 1 }, { t: "لا أتدخل", p: 0.5 }, { t: "أضحك", p: 0 }] },
    { q: "رأيت طاولة متسخة، ماذا تفعل؟", options: [{ t: "أنظفها", p: 1 }, { t: "أتركها", p: 0.5 }, { t: "أزيد توسيخها", p: 0 }] },
    { q: "لديك واجب منزلي، ماذا تفعل؟", options: [{ t: "أنجزه", p: 1 }, { t: "أؤجله", p: 0.5 }, { t: "لا أنجزه", p: 0 }] }
  ],
  4: [
    { q: "زميلك مختلف عنك، ماذا تفعل؟", options: [{ t: "أحترمه", p: 1 }, { t: "أتجنبه", p: 0.5 }, { t: "أسخر منه", p: 0 }] },
    { q: "في الصف، ماذا تفعل؟", options: [{ t: "أحترم القوانين", p: 1 }, { t: "ألتزم أحيانًا", p: 0.5 }, { t: "أخالفها", p: 0 }] },
    { q: "شخص محتاج، ماذا تفعل؟", options: [{ t: "أساعده", p: 1 }, { t: "أبحث عن شخص آخر يساعده", p: 0.5 }, { t: "أرفض", p: 0 }] },
    { q: "زميلك له رأي مختلف، ماذا تفعل؟", options: [{ t: "أحترم رأيه", p: 1 }, { t: "أتجاهله", p: 0.5 }, { t: "أهاجمه", p: 0 }] }
  ],
  5: [
    { q: "في الاختبار، ماذا تفعل؟", options: [{ t: "لا أغش", p: 1 }, { t: "أفكر في الغش", p: 0.5 }, { t: "أغش", p: 0 }] },
    { q: "نسيت واجبك، ماذا تفعل؟", options: [{ t: "أعترف", p: 1 }, { t: "أسكت", p: 0.5 }, { t: "أختلق عذرًا", p: 0 }] },
    { q: "في الساحة، ماذا تفعل؟", options: [{ t: "أحافظ على النظافة", p: 1 }, { t: "أتجاهل", p: 0.5 }, { t: "أرمي الأوساخ", p: 0 }] },
    { q: "صديقك حزين، ماذا تفعل؟", options: [{ t: "أسانده", p: 1 }, { t: "أراقب فقط", p: 0.5 }, { t: "أتركه", p: 0 }] }
  ],
  6: [
    { q: "في الطريق، ماذا تفعل؟", options: [{ t: "أحترمه الإشارة", p: 1 }, { t: "أنتظر قليلاً ثم أعبر", p: 0.5 }, { t: "أعبر دون احترام", p: 0 }] },
    { q: "رأيت ظلمًا، ماذا تفعل؟", options: [{ t: "أدافع عن المظلوم", p: 1 }, { t: "أتردد", p: 0.5 }, { t: "أتجاهل", p: 0 }] },
    { q: "وجدت شيئًا ضائعًا، ماذا تفعل؟", options: [{ t: "أرجعه", p: 1 }, { t: "أتركه", p: 0.5 }, { t: "آخذه", p: 0 }] },
    { q: "في مشروع جماعي، ماذا تفعل؟", options: [{ t: "أتفاعل مع المجموعة", p: 1 }, { t: "أشارك قليلاً", p: 0.5 }, { t: "لا أشارك", p: 0 }] }
  ]
};

export default function ElegantSchoolApp() {
  const [view, setView] = useState('landing');
  const [studentName, setStudentName] = useState("");
  const [selectedYear, setSelectedYear] = useState(1);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [currentAnswers, setCurrentAnswers] = useState([]);
  const [teacherYearView, setTeacherYearView] = useState(1);
  const [selectedResult, setSelectedResult] = useState(null);
  const [allResults, setAllResults] = useState(() => {
    const saved = localStorage.getItem('school_results_v4');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('school_results_v4', JSON.stringify(allResults));
  }, [allResults]);

  const handleFinish = (finalScore, finalAnswers) => {
    const record = {
      id: Date.now(),
      name: studentName,
      year: selectedYear,
      score: finalScore, // يتم حفظه كرقم عشري بدقة
      answers: finalAnswers,
      date: new Date().toLocaleString('ar-TN')
    };
    setAllResults([...allResults, record]);
    setScore(finalScore); // تحديث الـ state لغرض العرض الفوري
    setView('result');
  };

  const nextQuestion = (opt) => {
    const newScore = score + opt.p;
    const newAnswers = [...currentAnswers, { q: questionsByYear[selectedYear][currentQIndex].q, a: opt.t }];
    
    if (currentQIndex + 1 < 4) {
      setScore(newScore);
      setCurrentAnswers(newAnswers);
      setCurrentQIndex(currentQIndex + 1);
    } else {
      handleFinish(newScore, newAnswers);
    }
  };

  const deleteResult = (id, e) => {
    e.stopPropagation();
    if(window.confirm("هل أنت متأكد من حذف هذا السجل؟")) {
      setAllResults(allResults.filter(r => r.id !== id));
    }
  };

  return (
    <div 
      className="min-h-screen font-sans p-4 md:p-8 bg-fixed bg-cover bg-center" 
      dir="rtl"
      style={{ backgroundImage: `url(${schoolBackground})` }}
    >
      <div className="fixed inset-0 bg-indigo-950/60 backdrop-blur-[3px] -z-10"></div>

      <div className="max-w-xl mx-auto relative z-10">
        
        {/* Navigation */}
        <div className="flex justify-between items-center mb-8 p-4 bg-white/90 rounded-2xl shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">⭐</div>
            <span className="font-black text-xl text-indigo-900">قيمُنا Tunis</span>
          </div>
          {view !== 'landing' && (
            <button onClick={() => { setView('landing'); setStudentName(""); setCurrentAnswers([]); }} className="text-sm font-bold text-indigo-600 bg-white px-4 py-2 rounded-full shadow-sm hover:bg-indigo-50 transition-all">الرئيسية</button>
          )}
        </div>

        {/* Landing Page */}
        {view === 'landing' && (
          <div className="space-y-6 animate-in fade-in zoom-in duration-500">
            <div className="bg-indigo-600/95 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden backdrop-blur-md">
              <h1 className="text-4xl font-black mb-2">مرحباً بك!</h1>
              <p className="opacity-90 text-lg">نظام تقييم السلوك المدرسي التونسي</p>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <button onClick={() => setView('student_setup')} className="group bg-white/95 p-8 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all flex items-center gap-6 border-2 border-transparent hover:border-green-400">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl">🎒</div>
                <div className="text-right">
                  <h3 className="font-black text-xl text-green-700">دخول التلميذ</h3>
                  <p className="text-gray-400 text-sm">ابدأ التحدي الأخلاقي الآن</p>
                </div>
              </button>
              <button onClick={() => setView('teacher_dashboard')} className="group bg-white/95 p-8 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all flex items-center gap-6 border-2 border-transparent hover:border-indigo-400">
                <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-3xl">👨‍🏫</div>
                <div className="text-right">
                  <h3 className="font-black text-xl text-indigo-700">فضاء المعلم</h3>
                  <p className="text-gray-400 text-sm">مراجعة وحذف نتائج التلاميذ</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Student Setup */}
        {view === 'student_setup' && (
          <div className="bg-white/95 rounded-[2.5rem] p-8 shadow-2xl space-y-8 animate-in slide-in-from-bottom duration-500">
            <h2 className="text-2xl font-black text-center text-gray-800 underline decoration-green-400 decoration-4 underline-offset-8">بيانات التلميذ 📝</h2>
            <div className="space-y-4">
              <label className="block text-sm font-bold text-gray-500 mr-2">اسم التلميذ بالكامل:</label>
              <input 
                type="text" value={studentName} onChange={(e) => setStudentName(e.target.value)}
                className="w-full p-5 bg-gray-100/50 rounded-2xl border-2 border-transparent focus:border-green-400 outline-none font-bold text-lg transition-all"
                placeholder="مثال: يوسف حمدي"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-bold text-gray-500 mr-2">اختر سنتك الدراسية:</label>
              <div className="grid grid-cols-2 gap-3">
                {[1,2,3,4,5,6].map(y => (
                  <button 
                    key={y} onClick={() => setSelectedYear(y)}
                    className={`p-4 rounded-2xl font-bold text-sm transition-all ${selectedYear === y ? 'bg-green-500 text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-400 hover:bg-green-50'}`}
                  >السنة {yearLabels[y]}</button>
                ))}
              </div>
            </div>
            <button 
              disabled={!studentName} 
              onClick={() => { setScore(0); setCurrentQIndex(0); setCurrentAnswers([]); setView('quiz'); }}
              className="w-full bg-indigo-600 text-white p-5 rounded-2xl font-black text-xl shadow-xl disabled:opacity-30 transition-all hover:bg-indigo-700"
            >ابدأ الاختبار 🚀</button>
          </div>
        )}

        {/* Quiz View */}
        {view === 'quiz' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-end px-4">
              <span className="bg-white/90 px-4 py-1 rounded-full shadow-sm text-xs font-black text-indigo-600">السنة {yearLabels[selectedYear]}</span>
              <span className="text-sm font-bold text-white/90">الوضعية {currentQIndex + 1} من 4</span>
            </div>
            <div className="bg-white/95 p-8 rounded-[2.5rem] shadow-xl border-b-8 border-indigo-100">
              <h3 className="text-2xl font-black text-gray-800 leading-relaxed mb-8">{questionsByYear[selectedYear][currentQIndex].q}</h3>
              <div className="grid gap-4">
                {questionsByYear[selectedYear][currentQIndex].options.map((opt, i) => (
                  <button 
                    key={i} onClick={() => nextQuestion(opt)}
                    className="w-full p-5 text-right bg-gray-50 hover:bg-indigo-50 border-2 border-transparent hover:border-indigo-200 rounded-2xl font-bold text-gray-700 transition-all active:scale-95"
                  >{opt.t}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Result View */}
        {view === 'result' && (
          <div className="bg-white/95 rounded-[3rem] p-10 shadow-2xl text-center space-y-6 animate-in zoom-in duration-500">
            <div className="text-7xl">🏆</div>
            <h2 className="text-3xl font-black text-gray-800">أحسنت يا {studentName.split(' ')[0]}!</h2>
            <div className="py-6">
              <p className="text-gray-400 font-bold mb-2">رصيدك الأخلاقي النهائي</p>
              <div className="text-7xl font-black text-indigo-600">
                {Number(score).toLocaleString('ar-TN')} <span className="text-2xl text-gray-300">/ 4</span>
              </div>
            </div>
            <button onClick={() => setView('landing')} className="w-full bg-gray-800 text-white p-5 rounded-2xl font-black text-lg shadow-lg">العودة للرئيسية</button>
          </div>
        )}

        {/* Teacher Dashboard */}
        {view === 'teacher_dashboard' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-500">
            <div className="bg-white/95 p-6 rounded-[2rem] shadow-xl">
              <h2 className="font-black text-xl mb-4 text-indigo-900">سجل نتائج {yearLabels[teacherYearView]}:</h2>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {[1,2,3,4,5,6].map(y => (
                  <button key={y} onClick={() => setTeacherYearView(y)} className={`flex-shrink-0 px-5 py-2 rounded-xl font-bold transition-all ${teacherYearView === y ? 'bg-indigo-600 text-white scale-105 shadow-md' : 'bg-gray-100 text-gray-400'}`}>
                    {yearLabels[y].split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {allResults.filter(r => r.year === teacherYearView).length === 0 ? (
                <div className="bg-white/90 p-10 rounded-[2rem] text-center text-gray-400 font-bold border-2 border-dashed border-gray-200">لا توجد نتائج مسجلة</div>
              ) : (
                allResults.filter(r => r.year === teacherYearView).map((r) => (
                  <div 
                    key={r.id} 
                    onClick={() => setSelectedResult(r)}
                    className="bg-white/95 p-5 rounded-[1.5rem] shadow-sm flex justify-between items-center border-r-8 border-indigo-500 cursor-pointer hover:bg-indigo-50 transition-all group"
                  >
                    <div>
                      <h4 className="font-black text-gray-800 group-hover:text-indigo-600">{r.name}</h4>
                      <p className="text-[10px] text-gray-400 font-bold">{r.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-xl font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">
                        {/* استخدام Number() لضمان عرض 1.5 بدلاً من 2 */}
                        {Number(r.score).toLocaleString('ar-TN')} / 4
                      </div>
                      <button 
                        onClick={(e) => deleteResult(r.id, e)}
                        className="w-10 h-10 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all flex items-center justify-center shadow-sm"
                      >🗑️</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* --- Popup Modal for Details --- */}
        {selectedResult && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in duration-300">
              <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-black">{selectedResult.name}</h2>
                  <p className="opacity-80 font-bold">تفاصيل إجابات {yearLabels[selectedResult.year]}</p>
                </div>
                <button onClick={() => setSelectedResult(null)} className="text-3xl hover:rotate-90 transition-all">✕</button>
              </div>
              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                {selectedResult.answers.map((ans, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-2xl border-r-4 border-indigo-400">
                    <p className="text-xs text-gray-400 font-bold mb-1">الوضعية {idx + 1}:</p>
                    <p className="font-bold text-gray-800 mb-2 leading-relaxed">{ans.q}</p>
                    <p className="text-indigo-600 font-black text-sm">✅ الإجابة: {ans.a}</p>
                  </div>
                ))}
              </div>
              <div className="p-6 bg-indigo-50 text-center">
                <div className="inline-block bg-white px-10 py-4 rounded-2xl shadow-md">
                  <span className="text-gray-400 font-bold ml-2">المجموع الأخلاقي:</span>
                  <span className="text-3xl font-black text-indigo-600">{Number(selectedResult.score).toLocaleString('ar-TN')} / 4</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}