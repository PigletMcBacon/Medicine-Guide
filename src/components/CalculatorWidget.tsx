import { useState } from 'react';
import {
  calcAnc,
  calcAnionGapSuite,
  calcCha2ds2Va,
  calcChildPugh,
  calcCorrectedCa,
  calcCorrectedNa,
  calcCrCl,
  calcCurb65,
  calcGbs,
  calcHeartScore,
  calcMascc,
  calcWellsDvt,
  calcWellsPe,
  type CalcResult,
  type CalculatorId,
} from '../lib/calculators';

function ResultBox({ result }: { result: CalcResult }) {
  const styles = {
    normal:
      'border-emerald-200 bg-emerald-50/80 text-emerald-950 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-100',
    warning:
      'border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-100',
    danger:
      'border-rose-200 bg-rose-50/80 text-rose-950 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-100',
    info:
      'border-sky-200 bg-sky-50/80 text-sky-950 dark:border-sky-800/70 dark:bg-sky-950/40 dark:text-sky-100',
  }[result.severity];

  return (
    <div className={`mt-4 rounded-xl border p-4 ${styles}`}>
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-2xl font-bold">{result.primaryValue}</span>
        {result.unit && <span className="text-sm font-medium opacity-80">{result.unit}</span>}
      </div>
      <p className="mt-1 text-sm font-semibold">{result.interpretation}</p>
      <p className="mt-1.5 text-xs leading-relaxed opacity-90">{result.action}</p>

      {result.secondaryMetrics && result.secondaryMetrics.length > 0 && (
        <div className="mt-3 grid gap-2 border-t border-current/15 pt-3 sm:grid-cols-2">
          {result.secondaryMetrics.map((m) => (
            <div key={m.label} className="rounded-lg bg-white/60 px-2.5 py-1.5 text-xs dark:bg-slate-900/50">
              <div className="opacity-70">{m.label}</div>
              <div className="font-mono font-semibold">{m.value}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ToggleRow({
  label,
  points,
  checked,
  onChange,
}: {
  label: string;
  points?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
        />
        <span className="text-slate-800 dark:text-slate-200">{label}</span>
      </div>
      {points && (
        <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {points}
        </span>
      )}
    </label>
  );
}

function NumberField({
  label,
  unit,
  value,
  onChange,
  step = 'any',
}: {
  label: string;
  unit?: string;
  value: string;
  onChange: (v: string) => void;
  step?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
        {label} {unit && <span className="font-normal text-slate-400">({unit})</span>}
      </span>
      <input
        type="number"
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      />
    </label>
  );
}

export function CalculatorWidget({ id }: { id: CalculatorId }) {
  // CrCl state
  const [age, setAge] = useState('65');
  const [weight, setWeight] = useState('60');
  const [scr, setScr] = useState('1.5');
  const [sex, setSex] = useState<'male' | 'female'>('male');

  // Corrected Na state
  const [naVal, setNaVal] = useState('130');
  const [gluVal, setGluVal] = useState('450');

  // Corrected Ca state
  const [caVal, setCaVal] = useState('7.8');
  const [albVal, setAlbVal] = useState('2.5');

  // Anion Gap state
  const [agNa, setAgNa] = useState('134');
  const [agCl, setAgCl] = useState('98');
  const [agHco3, setAgHco3] = useState('12');
  const [agAlb, setAgAlb] = useState('3.5');
  const [agGlu, setAgGlu] = useState('480');
  const [agPaco2, setAgPaco2] = useState('26');

  // CURB-65 state
  const [curb, setCurb] = useState({
    confusion: false,
    bunOver19: false,
    rr30OrMore: false,
    lowBp: false,
    age65OrMore: false,
  });

  // CHA2DS2-VA state
  const [chads, setChads] = useState({
    chf: false,
    htn: true,
    ageGroup: '65to74' as 'under65' | '65to74' | '75plus',
    dm: false,
    strokeTia: false,
    vascular: false,
  });

  // HEART state
  const [heart, setHeart] = useState<{
    history: 0 | 1 | 2;
    ecg: 0 | 1 | 2;
    age: 0 | 1 | 2;
    riskFactors: 0 | 1 | 2;
    troponin: 0 | 1 | 2;
  }>({ history: 1, ecg: 0, age: 1, riskFactors: 1, troponin: 0 });

  // Wells state
  const [wellsMode, setWellsMode] = useState<'pe' | 'dvt'>('pe');
  const [wellsPe, setWellsPe] = useState({
    clinicalDvt: false,
    peMostLikely: false,
    hrOver100: false,
    immobOrSurgery: false,
    prevVte: false,
    hemoptysis: false,
    malignancy: false,
  });
  const [wellsDvt, setWellsDvt] = useState({
    activeCancer: false,
    paralysisOrCast: false,
    bedriddenOrSurgery: false,
    localizedTenderness: false,
    entireLegSwollen: false,
    calfSwelling3cm: false,
    pittingEdema: false,
    collateralVeins: false,
    previousDvt: false,
    alternativeDxLikely: false,
  });

  // GBS state
  const [gbsBun, setGbsBun] = useState('24');
  const [gbsHb, setGbsHb] = useState('10.5');
  const [gbsSex, setGbsSex] = useState<'male' | 'female'>('male');
  const [gbsSbp, setGbsSbp] = useState('105');
  const [gbsFlags, setGbsFlags] = useState({
    hr100OrMore: false,
    melena: true,
    syncope: false,
    hepaticDisease: false,
    cardiacFailure: false,
  });

  // Child-Pugh state
  const [cpBili, setCpBili] = useState('2.2');
  const [cpAlb, setCpAlb] = useState('3.0');
  const [cpInr, setCpInr] = useState('1.8');
  const [cpAscites, setCpAscites] = useState<1 | 2 | 3>(2);
  const [cpEnceph, setCpEnceph] = useState<1 | 2 | 3>(1);

  // ANC & MASCC state
  const [ancMode, setAncMode] = useState<'anc' | 'mascc'>('anc');
  const [wbc, setWbc] = useState('900');
  const [neutPct, setNeutPct] = useState('30');
  const [bandPct, setBandPct] = useState('5');
  const [mascc, setMascc] = useState({
    burden: 5 as 5 | 3 | 0,
    noHypotension: true,
    noCopd: true,
    solidOrNoFungal: true,
    noDehydration: true,
    outpatientAtOnset: true,
    ageUnder60: true,
  });

  if (id === 'crcl') {
    const a = Number(age) || 0;
    const w = Number(weight) || 0;
    const s = Number(scr) || 0;
    const result = a > 0 && w > 0 && s > 0 ? calcCrCl({ age: a, weightKg: w, scrMgDl: s, sex }) : null;
    return (
      <div>
        <div className="grid grid-cols-2 gap-3">
          <NumberField label="อายุ" unit="ปี" value={age} onChange={setAge} />
          <NumberField label="น้ำหนักตัว" unit="kg" value={weight} onChange={setWeight} />
          <NumberField label="Serum Cr" unit="mg/dL" value={scr} onChange={setScr} step="0.1" />
          <div>
            <span className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              เพศ
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(['male', 'female'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setSex(g)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    sex === g
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {g === 'male' ? 'ชาย' : 'หญิง (×0.85)'}
                </button>
              ))}
            </div>
          </div>
        </div>
        {result && <ResultBox result={result} />}
      </div>
    );
  }

  if (id === 'corrected-na') {
    const n = Number(naVal);
    const g = Number(gluVal);
    const result = n > 0 && g > 0 ? calcCorrectedNa({ na: n, glucoseMgDl: g }) : null;
    return (
      <div>
        <div className="grid grid-cols-2 gap-3">
          <NumberField label="Measured Na⁺" unit="mEq/L" value={naVal} onChange={setNaVal} />
          <NumberField label="Serum Glucose" unit="mg/dL" value={gluVal} onChange={setGluVal} />
        </div>
        {result && <ResultBox result={result} />}
      </div>
    );
  }

  if (id === 'corrected-ca') {
    const c = Number(caVal);
    const a = Number(albVal);
    const result = c > 0 && a > 0 ? calcCorrectedCa({ caMgDl: c, albuminGDl: a }) : null;
    return (
      <div>
        <div className="grid grid-cols-2 gap-3">
          <NumberField label="Measured Total Ca" unit="mg/dL" value={caVal} onChange={setCaVal} step="0.1" />
          <NumberField label="Serum Albumin" unit="g/dL" value={albVal} onChange={setAlbVal} step="0.1" />
        </div>
        {result && <ResultBox result={result} />}
      </div>
    );
  }

  if (id === 'anion-gap') {
    const na = Number(agNa);
    const cl = Number(agCl);
    const hco3 = Number(agHco3);
    const alb = agAlb.trim() ? Number(agAlb) : undefined;
    const glu = agGlu.trim() ? Number(agGlu) : undefined;
    const paco2 = agPaco2.trim() ? Number(agPaco2) : undefined;
    const result =
      na > 0 && cl > 0 && hco3 > 0
        ? calcAnionGapSuite({ na, cl, hco3, albuminGDl: alb, glucoseMgDl: glu, paco2 })
        : null;
    return (
      <div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <NumberField label="Na⁺" unit="mEq/L" value={agNa} onChange={setAgNa} />
          <NumberField label="Cl⁻" unit="mEq/L" value={agCl} onChange={setAgCl} />
          <NumberField label="HCO₃⁻" unit="mEq/L" value={agHco3} onChange={setAgHco3} />
          <NumberField label="Albumin (optional)" unit="g/dL" value={agAlb} onChange={setAgAlb} step="0.1" />
          <NumberField label="Glucose (optional)" unit="mg/dL" value={agGlu} onChange={setAgGlu} />
          <NumberField label="PaCO₂ (optional)" unit="mmHg" value={agPaco2} onChange={setAgPaco2} />
        </div>
        {result && <ResultBox result={result} />}
      </div>
    );
  }

  if (id === 'curb65') {
    const result = calcCurb65(curb);
    return (
      <div>
        <div className="space-y-2">
          <ToggleRow label="Confusion (ซึม สับสนใหม่ / AMTS ≤ 8)" points="+1" checked={curb.confusion} onChange={(v) => setCurb({ ...curb, confusion: v })} />
          <ToggleRow label="BUN > 19 mg/dL (> 7 mmol/L)" points="+1" checked={curb.bunOver19} onChange={(v) => setCurb({ ...curb, bunOver19: v })} />
          <ToggleRow label="Respiratory Rate ≥ 30 /min" points="+1" checked={curb.rr30OrMore} onChange={(v) => setCurb({ ...curb, rr30OrMore: v })} />
          <ToggleRow label="Blood Pressure: SBP < 90 หรือ DBP ≤ 60 mmHg" points="+1" checked={curb.lowBp} onChange={(v) => setCurb({ ...curb, lowBp: v })} />
          <ToggleRow label="Age ≥ 65 ปี" points="+1" checked={curb.age65OrMore} onChange={(v) => setCurb({ ...curb, age65OrMore: v })} />
        </div>
        <ResultBox result={result} />
      </div>
    );
  }

  if (id === 'cha2ds2-va') {
    const result = calcCha2ds2Va(chads);
    return (
      <div>
        <div className="space-y-2">
          <ToggleRow label="C — Heart Failure / LV dysfunction (LVEF ≤ 40%)" points="+1" checked={chads.chf} onChange={(v) => setChads({ ...chads, chf: v })} />
          <ToggleRow label="H — Hypertension" points="+1" checked={chads.htn} onChange={(v) => setChads({ ...chads, htn: v })} />
          <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">A — อายุ (Age)</div>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { key: 'under65', label: '< 65 (0)' },
                { key: '65to74', label: '65–74 (+1)' },
                { key: '75plus', label: '≥ 75 (+2)' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setChads({ ...chads, ageGroup: opt.key as 'under65' | '65to74' | '75plus' })}
                  className={`rounded-lg border px-2 py-1.5 text-xs font-semibold ${
                    chads.ageGroup === opt.key
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <ToggleRow label="D — Diabetes Mellitus" points="+1" checked={chads.dm} onChange={(v) => setChads({ ...chads, dm: v })} />
          <ToggleRow label="S₂ — Prior Stroke / TIA / Systemic Embolism" points="+2" checked={chads.strokeTia} onChange={(v) => setChads({ ...chads, strokeTia: v })} />
          <ToggleRow label="V — Vascular Disease (Prior MI, PAD, Aortic plaque)" points="+1" checked={chads.vascular} onChange={(v) => setChads({ ...chads, vascular: v })} />
        </div>
        <ResultBox result={result} />
      </div>
    );
  }

  if (id === 'heart-score') {
    const result = calcHeartScore(heart);
    const groups: Array<{
      key: keyof typeof heart;
      title: string;
      opts: [string, string, string];
    }> = [
      { key: 'history', title: 'H — History', opts: ['Slightly suspicious (0)', 'Moderately suspicious (+1)', 'Highly suspicious (+2)'] },
      { key: 'ecg', title: 'E — ECG', opts: ['Normal (0)', 'Non-specific repolarization (+1)', 'Significant ST deviation (+2)'] },
      { key: 'age', title: 'A — Age', opts: ['< 45 ปี (0)', '45–64 ปี (+1)', '≥ 65 ปี (+2)'] },
      { key: 'riskFactors', title: 'R — Risk Factors', opts: ['ไม่มี (0)', '1–2 ปัจจัยเสี่ยง (+1)', '≥ 3 ปัจจัย หรือมี ASCVD (+2)'] },
      { key: 'troponin', title: 'T — Initial Troponin', opts: ['≤ Normal limit (0)', '1–3× Normal limit (+1)', '> 3× Normal limit (+2)'] },
    ];
    return (
      <div>
        <div className="space-y-3">
          {groups.map((g) => (
            <div key={g.key} className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">{g.title}</div>
              <div className="grid gap-1.5 sm:grid-cols-3">
                {([0, 1, 2] as const).map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setHeart({ ...heart, [g.key]: val })}
                    className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium ${
                      heart[g.key] === val
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {g.opts[val]}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <ResultBox result={result} />
      </div>
    );
  }

  if (id === 'wells') {
    const result = wellsMode === 'pe' ? calcWellsPe(wellsPe) : calcWellsDvt(wellsDvt);
    return (
      <div>
        <div className="mb-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          {(['pe', 'dvt'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setWellsMode(m)}
              className={`rounded-lg py-1.5 text-xs font-bold uppercase transition ${
                wellsMode === m
                  ? 'bg-white text-teal-700 shadow-xs dark:bg-slate-900 dark:text-teal-400'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Wells {m.toUpperCase()}
            </button>
          ))}
        </div>
        {wellsMode === 'pe' ? (
          <div className="space-y-2">
            <ToggleRow label="Clinical signs & symptoms of DVT" points="+3" checked={wellsPe.clinicalDvt} onChange={(v) => setWellsPe({ ...wellsPe, clinicalDvt: v })} />
            <ToggleRow label="PE is #1 diagnosis หรือโอกาสเท่าๆ กับโรคอื่น" points="+3" checked={wellsPe.peMostLikely} onChange={(v) => setWellsPe({ ...wellsPe, peMostLikely: v })} />
            <ToggleRow label="Heart Rate > 100 /min" points="+1.5" checked={wellsPe.hrOver100} onChange={(v) => setWellsPe({ ...wellsPe, hrOver100: v })} />
            <ToggleRow label="Immobilization ≥ 3 วัน หรือผ่าตัดภายใน 4 สัปดาห์" points="+1.5" checked={wellsPe.immobOrSurgery} onChange={(v) => setWellsPe({ ...wellsPe, immobOrSurgery: v })} />
            <ToggleRow label="Previous objectively diagnosed DVT / PE" points="+1.5" checked={wellsPe.prevVte} onChange={(v) => setWellsPe({ ...wellsPe, prevVte: v })} />
            <ToggleRow label="Hemoptysis (ไอเป็นเลือด)" points="+1" checked={wellsPe.hemoptysis} onChange={(v) => setWellsPe({ ...wellsPe, hemoptysis: v })} />
            <ToggleRow label="Malignancy (รักษาภายใน 6 เดือน หรือ palliative)" points="+1" checked={wellsPe.malignancy} onChange={(v) => setWellsPe({ ...wellsPe, malignancy: v })} />
          </div>
        ) : (
          <div className="space-y-2">
            <ToggleRow label="Active cancer" points="+1" checked={wellsDvt.activeCancer} onChange={(v) => setWellsDvt({ ...wellsDvt, activeCancer: v })} />
            <ToggleRow label="Paralysis, paresis หรือใส่เฝือกขา" points="+1" checked={wellsDvt.paralysisOrCast} onChange={(v) => setWellsDvt({ ...wellsDvt, paralysisOrCast: v })} />
            <ToggleRow label="นอนติดเตียง ≥ 3 วัน หรือผ่าตัดใหญ่ภายใน 12 สัปดาห์" points="+1" checked={wellsDvt.bedriddenOrSurgery} onChange={(v) => setWellsDvt({ ...wellsDvt, bedriddenOrSurgery: v })} />
            <ToggleRow label="กดเจ็บตามแนวหลอดเลือดดำลึก (Deep venous system)" points="+1" checked={wellsDvt.localizedTenderness} onChange={(v) => setWellsDvt({ ...wellsDvt, localizedTenderness: v })} />
            <ToggleRow label="ขาบวมทั้งข้าง (Entire leg swollen)" points="+1" checked={wellsDvt.entireLegSwollen} onChange={(v) => setWellsDvt({ ...wellsDvt, entireLegSwollen: v })} />
            <ToggleRow label="เส้นรอบวงน่องใหญ่กว่าอีกข้าง > 3 cm" points="+1" checked={wellsDvt.calfSwelling3cm} onChange={(v) => setWellsDvt({ ...wellsDvt, calfSwelling3cm: v })} />
            <ToggleRow label="Pitting edema เฉพาะข้างที่มีอาการ" points="+1" checked={wellsDvt.pittingEdema} onChange={(v) => setWellsDvt({ ...wellsDvt, pittingEdema: v })} />
            <ToggleRow label="Collateral superficial veins (non-varicose)" points="+1" checked={wellsDvt.collateralVeins} onChange={(v) => setWellsDvt({ ...wellsDvt, collateralVeins: v })} />
            <ToggleRow label="เคยเป็น DVT มาก่อน" points="+1" checked={wellsDvt.previousDvt} onChange={(v) => setWellsDvt({ ...wellsDvt, previousDvt: v })} />
            <ToggleRow label="มีโรคอื่นที่น่าจะเป็นไปได้เท่ากันหรือมากกว่า" points="-2" checked={wellsDvt.alternativeDxLikely} onChange={(v) => setWellsDvt({ ...wellsDvt, alternativeDxLikely: v })} />
          </div>
        )}
        <ResultBox result={result} />
      </div>
    );
  }

  if (id === 'gbs') {
    const result = calcGbs({
      bunMgDl: Number(gbsBun) || 0,
      hbGDl: Number(gbsHb) || 0,
      sex: gbsSex,
      sbp: Number(gbsSbp) || 0,
      ...gbsFlags,
    });
    return (
      <div>
        <div className="mb-3 grid grid-cols-2 gap-3">
          <NumberField label="BUN" unit="mg/dL" value={gbsBun} onChange={setGbsBun} />
          <NumberField label="Hemoglobin" unit="g/dL" value={gbsHb} onChange={setGbsHb} step="0.1" />
          <NumberField label="Systolic BP" unit="mmHg" value={gbsSbp} onChange={setGbsSbp} />
          <div>
            <span className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">เพศ</span>
            <div className="grid grid-cols-2 gap-1.5">
              {(['male', 'female'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGbsSex(g)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                    gbsSex === g
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {g === 'male' ? 'ชาย' : 'หญิง'}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <ToggleRow label="Heart Rate ≥ 100 /min" points="+1" checked={gbsFlags.hr100OrMore} onChange={(v) => setGbsFlags({ ...gbsFlags, hr100OrMore: v })} />
          <ToggleRow label="Melena (ถ่ายดำ)" points="+1" checked={gbsFlags.melena} onChange={(v) => setGbsFlags({ ...gbsFlags, melena: v })} />
          <ToggleRow label="Syncope (วูบ/หมดสติ)" points="+2" checked={gbsFlags.syncope} onChange={(v) => setGbsFlags({ ...gbsFlags, syncope: v })} />
          <ToggleRow label="Hepatic disease (โรคตับ/ตับแข็ง)" points="+2" checked={gbsFlags.hepaticDisease} onChange={(v) => setGbsFlags({ ...gbsFlags, hepaticDisease: v })} />
          <ToggleRow label="Cardiac failure" points="+2" checked={gbsFlags.cardiacFailure} onChange={(v) => setGbsFlags({ ...gbsFlags, cardiacFailure: v })} />
        </div>
        <ResultBox result={result} />
      </div>
    );
  }

  if (id === 'child-pugh') {
    const result = calcChildPugh({
      bilirubinMgDl: Number(cpBili) || 1,
      albuminGDl: Number(cpAlb) || 4,
      inr: Number(cpInr) || 1,
      ascites: cpAscites,
      encephalopathy: cpEnceph,
    });
    return (
      <div>
        <div className="mb-3 grid grid-cols-3 gap-2.5">
          <NumberField label="Total Bili" unit="mg/dL" value={cpBili} onChange={setCpBili} step="0.1" />
          <NumberField label="Albumin" unit="g/dL" value={cpAlb} onChange={setCpAlb} step="0.1" />
          <NumberField label="INR" value={cpInr} onChange={setCpInr} step="0.1" />
        </div>
        <div className="space-y-3">
          <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">Ascites (ท้องมาน)</div>
            <div className="grid grid-cols-3 gap-1.5">
              {([
                [1, 'ไม่มี (1)'],
                [2, 'เล็กน้อย/คุมได้ (2)'],
                [3, 'ปานกลาง–มาก (3)'],
              ] as const).map(([v, label]) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setCpAscites(v)}
                  className={`rounded-lg border px-2 py-1.5 text-xs font-medium ${
                    cpAscites === v
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">Hepatic Encephalopathy</div>
            <div className="grid grid-cols-3 gap-1.5">
              {([
                [1, 'ไม่มี (1)'],
                [2, 'Grade 1–2 (2)'],
                [3, 'Grade 3–4 (3)'],
              ] as const).map(([v, label]) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setCpEnceph(v)}
                  className={`rounded-lg border px-2 py-1.5 text-xs font-medium ${
                    cpEnceph === v
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <ResultBox result={result} />
      </div>
    );
  }

  // anc-mascc
  const result =
    ancMode === 'anc'
      ? calcAnc({
          wbcCellsPerUl: Number(wbc) || 0,
          neutrophilPct: Number(neutPct) || 0,
          bandPct: Number(bandPct) || 0,
        })
      : calcMascc(mascc);

  return (
    <div>
      <div className="mb-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
        {([
          ['anc', 'ANC Calculator'],
          ['mascc', 'MASCC Risk Index'],
        ] as const).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => setAncMode(m)}
            className={`rounded-lg py-1.5 text-xs font-bold transition ${
              ancMode === m
                ? 'bg-white text-teal-700 shadow-xs dark:bg-slate-900 dark:text-teal-400'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {ancMode === 'anc' ? (
        <div className="grid grid-cols-3 gap-2.5">
          <NumberField label="WBC" unit="cells/µL" value={wbc} onChange={setWbc} />
          <NumberField label="% Neutrophil" unit="%" value={neutPct} onChange={setNeutPct} />
          <NumberField label="% Bands" unit="%" value={bandPct} onChange={setBandPct} />
        </div>
      ) : (
        <div className="space-y-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">Burden of FN Illness (อาการโดยรวม)</div>
            <div className="grid grid-cols-3 gap-1.5">
              {([
                [5, 'No / Mild (+5)'],
                [3, 'Moderate (+3)'],
                [0, 'Severe (0)'],
              ] as const).map(([v, label]) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setMascc({ ...mascc, burden: v })}
                  className={`rounded-lg border px-2 py-1.5 text-xs font-medium ${
                    mascc.burden === v
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <ToggleRow label="No hypotension (SBP ≥ 90 mmHg)" points="+5" checked={mascc.noHypotension} onChange={(v) => setMascc({ ...mascc, noHypotension: v })} />
          <ToggleRow label="No COPD" points="+4" checked={mascc.noCopd} onChange={(v) => setMascc({ ...mascc, noCopd: v })} />
          <ToggleRow label="Solid tumor หรือ Hematologic ไม่มีประวัติเชื้อรา" points="+4" checked={mascc.solidOrNoFungal} onChange={(v) => setMascc({ ...mascc, solidOrNoFungal: v })} />
          <ToggleRow label="No dehydration requiring IV fluids" points="+3" checked={mascc.noDehydration} onChange={(v) => setMascc({ ...mascc, noDehydration: v })} />
          <ToggleRow label="Outpatient status at onset of fever" points="+3" checked={mascc.outpatientAtOnset} onChange={(v) => setMascc({ ...mascc, outpatientAtOnset: v })} />
          <ToggleRow label="Age < 60 ปี" points="+2" checked={mascc.ageUnder60} onChange={(v) => setMascc({ ...mascc, ageUnder60: v })} />
        </div>
      )}
      <ResultBox result={result} />
    </div>
  );
}
