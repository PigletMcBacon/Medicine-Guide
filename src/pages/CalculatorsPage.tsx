import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { CALCULATOR_LIST, type CalculatorId } from '../lib/calculators';
import { CalculatorWidget } from '../components/CalculatorWidget';

export function CalculatorsPage() {
  const [selected, setSelected] = useState<CalculatorId>('crcl');
  const current = CALCULATOR_LIST.find((c) => c.id === selected) ?? CALCULATOR_LIST[0];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <Calculator className="h-6 w-6 text-teal-600 dark:text-teal-400" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Clinical Calculators & Scores
          </h1>
        </div>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          รวมสูตรคำนวณและสกอร์ที่ใช้บ่อยที่สุดบนหอผู้ป่วยอายุรกรรม พร้อมคำแนะนำการตัดสินใจทางคลินิก
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Selector List */}
        <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {CALCULATOR_LIST.map((calc) => {
            const active = calc.id === selected;
            return (
              <button
                key={calc.id}
                type="button"
                onClick={() => setSelected(calc.id)}
                className={`shrink-0 rounded-2xl border px-4 py-3 text-left transition lg:w-full ${
                  active
                    ? 'border-teal-600 bg-teal-50/90 shadow-xs dark:border-teal-500 dark:bg-teal-950/60'
                    : 'border-slate-200 bg-white hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {calc.name}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {calc.category}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Calculator Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 border-b border-slate-100 pb-4 dark:border-slate-800">
            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
              {current.category}
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
              {current.name}
            </h2>
            <p className="text-sm text-teal-700 dark:text-teal-400">{current.nameTh}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{current.shortDesc}</p>
          </div>

          <CalculatorWidget id={current.id} />
        </div>
      </div>
    </div>
  );
}
