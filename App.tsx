
import React, { useState, useEffect, useMemo } from 'react';
import { EthMonth, EthMonthAmharic, EthWeekdayAmharic, Holiday } from './types';
import { toEthiopian, getDaysInMonth, getStartWeekday } from './services/calendarLogic';
import { HOLIDAYS } from './services/data';

const App: React.FC = () => {
  const [currentYear, setCurrentYear] = useState(2018);
  const [currentMonthIndex, setCurrentMonthIndex] = useState(1); // 1-13
  const [today, setToday] = useState<{year: number, month: number, day: number} | null>(null);
  const [selectedHoliday, setSelectedHoliday] = useState<Holiday | null>(null);
  const [showChurches, setShowChurches] = useState(false);

  useEffect(() => {
    const now = new Date();
    setToday(toEthiopian(now));
  }, []);

  const monthKeys = Object.values(EthMonth);
  const amharicMonths = Object.values(EthMonthAmharic);

  const daysInMonth = useMemo(() => getDaysInMonth(currentMonthIndex, currentYear), [currentMonthIndex, currentYear]);
  const startWeekday = useMemo(() => getStartWeekday(currentYear, currentMonthIndex), [currentYear, currentMonthIndex]);

  const navigateMonth = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      if (currentMonthIndex === 13) {
        if (currentYear < 2100) {
          setCurrentYear(prev => prev + 1);
          setCurrentMonthIndex(1);
        }
      } else {
        setCurrentMonthIndex(prev => prev + 1);
      }
    } else {
      if (currentMonthIndex === 1) {
        if (currentYear > 2018) {
          setCurrentYear(prev => prev - 1);
          setCurrentMonthIndex(13);
        }
      } else {
        setCurrentMonthIndex(prev => prev - 1);
      }
    }
  };

  const getHolidayForDay = (day: number) => {
    return HOLIDAYS.find(h => h.month === monthKeys[currentMonthIndex - 1] && h.day === day);
  };

  const isToday = (day: number) => {
    return today?.year === currentYear && today?.month === currentMonthIndex && today?.day === day;
  };

  const years = Array.from({ length: 2100 - 2018 + 1 }, (_, i) => 2018 + i);

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative parchment-texture">
      {/* HEADER SECTION */}
      <header className="bg-[#8b0000] text-[#ffd700] p-4 text-center manuscript-banner border-b-4 border-[#ffd700]">
        <h1 className="text-xl font-bold mb-2 leading-tight font-serif italic">የኢትዮጵያ ኦርቶዶክስ ተዋህዶ ቤ/ክ የንግስ በዓላት</h1>
        <select 
          value={currentYear}
          onChange={(e) => setCurrentYear(Number(e.target.value))}
          className="bg-[#fdf5e6] text-[#3d2b1f] border-2 border-[#ffd700] rounded px-2 py-1 font-bold"
        >
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </header>

      {/* MONTH NAVIGATION BAR */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#fdf5e6]">
        <button 
          onClick={() => navigateMonth('prev')}
          className="text-3xl text-[#8b0000] font-bold p-2 active:opacity-50"
        >
          ‹
        </button>
        <div className="text-2xl font-bold text-[#8b0000]">
          {amharicMonths[currentMonthIndex - 1]}
        </div>
        <button 
          onClick={() => navigateMonth('next')}
          className="text-3xl text-[#8b0000] font-bold p-2 active:opacity-50"
        >
          ›
        </button>
      </div>

      {/* WEEKDAY ROW */}
      <div className="grid grid-cols-7 bg-[#fdf5e6] border-y border-[#3d2b1f]/20">
        {EthWeekdayAmharic.map(day => (
          <div key={day} className="text-center py-2 text-sm font-bold text-[#3d2b1f]">
            {day}
          </div>
        ))}
      </div>

      {/* CALENDAR GRID */}
      <div className="grid grid-cols-7 gap-px bg-[#3d2b1f]/10 p-1 flex-grow">
        {Array.from({ length: startWeekday }).map((_, i) => (
          <div key={`empty-${i}`} className="bg-[#fdf5e6]/50 min-h-[75px]"></div>
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const dayNum = i + 1;
          const holiday = getHolidayForDay(dayNum);
          const todayMarker = isToday(dayNum);
          
          return (
            <div 
              key={dayNum}
              onClick={() => holiday && setSelectedHoliday(holiday)}
              className={`
                min-h-[75px] relative p-1 cursor-pointer flex flex-col items-center justify-center overflow-hidden transition-all
                ${holiday ? 'bg-[#f5e6d3] tibeb-holiday-border shadow-sm' : 'bg-[#fdf5e6]'}
                ${todayMarker ? 'ring-4 ring-inset ring-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)] z-10' : ''}
              `}
            >
              <span className={`
                ${holiday ? 'text-2xl font-black text-[#8b0000] leading-none mb-0.5' : 'absolute top-0.5 left-1 text-sm text-[#3d2b1f]/60'}
                ${todayMarker && !holiday ? 'text-blue-700 font-bold' : ''}
              `}>
                {dayNum}
              </span>
              {holiday && (
                <>
                  <span className="text-[8px] sm:text-[9px] font-bold text-[#8b0000] text-center px-0.5 leading-tight break-words max-h-[3em] overflow-hidden">
                    {holiday.name}
                  </span>
                  <div className="absolute top-1 right-1 w-1 h-1 bg-[#8b0000] rounded-full"></div>
                </>
              )}
              {todayMarker && (
                 <div className="absolute bottom-1 right-1 px-1 bg-blue-600 text-white text-[7px] font-bold rounded uppercase">ዛሬ</div>
              )}
            </div>
          );
        })}
      </div>

      {/* FOOTER SECTION */}
      <footer className="bg-[#8b0000] text-[#ffd700] py-4 text-center text-xs sm:text-sm font-bold border-t-4 border-[#ffd700] px-2">
        የኢትዮጵያ ኦርቶዶክስ ተዋህዶ ቤ/ክ የንግስ በዓላት (2018–2100)
      </footer>

      {/* HOLIDAY DETAIL OVERLAY */}
      {selectedHoliday && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#fdf5e6] parchment-texture w-full max-w-sm rounded-lg border-4 border-[#8b0000] overflow-hidden flex flex-col max-h-[90vh] shadow-2xl">
            <div className="bg-[#8b0000] text-[#ffd700] p-3 flex justify-between items-center manuscript-banner">
              <h3 className="font-bold">{EthMonthAmharic[selectedHoliday.month]} {selectedHoliday.day}</h3>
              <button onClick={() => { setSelectedHoliday(null); setShowChurches(false); }} className="text-2xl font-bold">&times;</button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <h2 className="text-2xl font-black text-[#8b0000] mb-4 text-center">{selectedHoliday.name}</h2>
              <div className="text-lg leading-relaxed mb-6 text-center italic border-b border-[#8b0000]/10 pb-4 text-[#3d2b1f]">
                {selectedHoliday.details}
              </div>

              {!showChurches ? (
                <button 
                  onClick={() => setShowChurches(true)}
                  className="w-full bg-[#8b0000] text-[#ffd700] py-3 rounded-md font-bold text-lg active:scale-95 transition-transform shadow-lg border border-[#ffd700]/30"
                >
                  Show churches to go to
                </button>
              ) : (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h4 className="font-bold border-b-2 border-[#8b0000] pb-1 text-[#8b0000]">የአጥቢያ አብያተ ክርስቲያናት (Addis Ababa)</h4>
                  {selectedHoliday.churches.length > 0 ? (
                    selectedHoliday.churches.map((church, idx) => (
                      <div key={idx} className="bg-white/60 p-3 rounded-md border-l-4 border-[#006400] shadow-sm">
                        <div className="font-bold text-[#3d2b1f]">{church.name}</div>
                        <div className="text-xs text-[#3d2b1f]/80 mt-1 font-medium italic">አካባቢ፦ {church.location}</div>
                      </div>
                    ))
                  ) : (
                    <div className="text-sm text-center py-4 text-[#3d2b1f]">No specific church list available for this day.</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
