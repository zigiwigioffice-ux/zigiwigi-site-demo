import React, { useEffect, useState, useRef } from 'react';
import { BarChart3, Building2, Rocket, History, Cpu } from 'lucide-react';

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
}

function RollingCounter({ end, suffix = "", prefix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const duration = 1500;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Cubic ease-out
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, end]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function CounterBand() {
  return (
    <div className="bg-brand-black text-white py-16" id="performance-counters">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-12 gap-x-6" id="counter_stats_grid">
          
          {/* Stat 1 */}
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-theme-green/10 rounded-xl flex items-center justify-center text-theme-green flex-shrink-0 group-hover:bg-[#22c55e]/20 transition-colors">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-title font-extrabold text-white flex items-baseline gap-0.5">
                <RollingCounter end={47} prefix="₹" suffix="Cr+" />
              </div>
              <p className="text-[11px] font-body text-neutral-400 mt-1 uppercase tracking-wider leading-none">
                Sales Delivered
              </p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-theme-green/10 rounded-xl flex items-center justify-center text-theme-green flex-shrink-0 group-hover:bg-[#22c55e]/20 transition-colors">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-title font-extrabold text-white flex items-baseline gap-0.5" id="brands_scaled_counter">
                <RollingCounter end={28} suffix="+" />
              </div>
              <p className="text-[11px] font-body text-neutral-400 mt-1 uppercase tracking-wider leading-none">
                Brands Scaled
              </p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-theme-green/10 rounded-xl flex items-center justify-center text-theme-green flex-shrink-0 group-hover:bg-[#22c55e]/20 transition-colors">
              <Rocket className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-title font-extrabold text-white flex items-baseline gap-0.5">
                <RollingCounter end={10} suffix="X" />
              </div>
              <p className="text-[11px] font-body text-neutral-400 mt-1 uppercase tracking-wider leading-none">
                Average ROI
              </p>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-theme-green/10 rounded-xl flex items-center justify-center text-theme-green flex-shrink-0 group-hover:bg-[#22c55e]/20 transition-colors">
              <History className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-title font-extrabold text-white flex items-baseline gap-0.5">
                <RollingCounter end={5} suffix="+" />
              </div>
              <p className="text-[11px] font-body text-neutral-400 mt-1 uppercase tracking-wider leading-none">
                Years of Execution
              </p>
            </div>
          </div>

          {/* Stat 5 */}
          <div className="flex items-center gap-4 group cols-span-2 md:col-span-1">
            <div className="w-12 h-12 bg-theme-green/10 rounded-xl flex items-center justify-center text-theme-green flex-shrink-0 group-hover:bg-[#22c55e]/20 transition-colors">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-title font-extrabold text-white flex items-baseline gap-0.5">
                <RollingCounter end={2} />
              </div>
              <p className="text-[11px] font-body text-neutral-400 mt-1 uppercase tracking-wider leading-none">
                AI Products Built
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
