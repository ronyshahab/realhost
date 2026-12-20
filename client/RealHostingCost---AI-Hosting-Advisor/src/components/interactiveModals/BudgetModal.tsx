import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useCurrency } from '../../context/CurrencyContext';

interface BudgetModalProps {
  budget: number; // always stored in USD
  setBudget: (budget: number) => void;
  setStep: (step: number) => void;
  tenure: number,
  setTenure: (tenure: number) => void,
}

const MIN_BUDGET = 1; // USD
const MAX_BUDGET = 1000; // USD

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

const TENURE_OPTIONS = [1, 12, 24, 36, 48];

// Log scale: position (0..1) <-> USD value
const percentToValue = (p: number) => MIN_BUDGET * Math.pow(MAX_BUDGET / MIN_BUDGET, p);
const valueToPercent = (v: number) =>
  Math.log(clamp(v, MIN_BUDGET, MAX_BUDGET) / MIN_BUDGET) / Math.log(MAX_BUDGET / MIN_BUDGET);

// Tick labels, in the selected currency's own units
const DEFAULT_TICKS = [1, 10, 100, 500];
const TICKS: Record<string, number[]> = {
  INR: [100, 1000, 10000, 50000],
};

const BudgetModal = ({ budget, setBudget, setStep, tenure, setTenure }: BudgetModalProps) => {
  const { currency, getSymbol, getRate, formatPrice } = useCurrency();
  const symbol = getSymbol();
  const rate = getRate();

  const toLocal = (usd: number) => usd * rate;
  const toUSD = (local: number) => local / rate;

  const trackRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState<string | null>(null);

  const percent = valueToPercent(budget) * 100;
  const displayValue = Math.round(toLocal(budget));
  const minLocal = Math.ceil(toLocal(MIN_BUDGET));
  const maxLocal = Math.floor(toLocal(MAX_BUDGET));
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';

  const setBudgetUSD = (usd: number) =>
    setBudget(Math.round(clamp(usd, MIN_BUDGET, MAX_BUDGET) * 100) / 100);

  const updateFromPointer = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const p = clamp((clientX - rect.left) / rect.width, 0, 1);
    setBudgetUSD(percentToValue(p));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraft(null);
    updateFromPointer(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) updateFromPointer(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // Step in the displayed currency so it feels natural
    const step = (e.shiftKey ? 10 : 1) * (currency === 'INR' ? 10 : 1);
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setDraft(null);
      setBudgetUSD(toUSD(displayValue + step));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setDraft(null);
      setBudgetUSD(toUSD(displayValue - step));
    }
  };

  const ticks = (TICKS[currency] ?? DEFAULT_TICKS)
    .filter((v) => {
      const usd = toUSD(v);
      return usd >= MIN_BUDGET && usd <= MAX_BUDGET;
    })
    .map((v) => ({ value: v, left: valueToPercent(toUSD(v)) * 100 }));

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-base sm:text-lg font-medium text-slate-900 dark:text-[#F4F7FB]">
          What is your monthly hosting budget?
        </h3>
        <p className="text-xs text-slate-500 dark:text-[#7D8796] mt-1">
          Adjust your budget to find hosting plans that fit your needs.
        </p>

        {/* <h2>Total budget: {symbol} {tenure*budget}</h2> */}

        {/* <h2>{tenure}</h2>
        <h2>{budget}</h2> */}
      </div>

      <div className="p-5 rounded-2xl border border-slate-200 dark:border-[#2A303A] bg-white dark:bg-[#181C23] space-y-5">
        <div className="text-center">
          <label className="text-sm text-slate-500 dark:text-[#7D8796]">Monthly budget</label>

          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="text-2xl font-semibold text-blue-600 dark:text-[#3979F5]">{symbol}</span>

            <input
              type="number"
              min={minLocal}
              max={maxLocal}
              step={1}
              value={draft ?? displayValue}
              onChange={(e) => {
                const raw = e.target.value;
                setDraft(raw);
                const n = Number(raw);
                if (raw !== '' && n >= minLocal && n <= maxLocal) {
                  setBudgetUSD(toUSD(n));
                }
              }}
              onBlur={() => setDraft(null)} // snap back to the valid value
              className="w-36 text-3xl font-semibold text-center bg-transparent text-slate-900 dark:text-[#F4F7FB] outline-none border-b border-slate-200 dark:border-[#2A303A] focus:border-blue-600 dark:focus:border-[#3979F5]"
            />
          </div>

          <p className="text-xs text-slate-500 dark:text-[#7D8796] mt-2">
            {formatPrice(MIN_BUDGET)} – {formatPrice(MAX_BUDGET)} per month
          </p>
        </div>

        <div>
          <div
            role="slider"
            tabIndex={0}
            aria-label="Monthly budget"
            aria-valuemin={minLocal}
            aria-valuemax={maxLocal}
            aria-valuenow={displayValue}
            aria-valuetext={`${formatPrice(budget)} per month`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            style={{ touchAction: 'none' }}
            className="relative h-6 flex items-center cursor-pointer select-none outline-none group"
          >
            <div ref={trackRef} className="relative w-full h-2 rounded-full bg-slate-200 dark:bg-[#2A303A]">
              <div
                className="absolute left-0 top-0 h-full rounded-full bg-blue-600 dark:bg-[#3979F5]"
                style={{ width: `${percent}%` }}
              />
              <div
                className="absolute top-1/2 w-5 h-5 rounded-full bg-white border-2 border-blue-600 dark:border-[#3979F5] shadow group-focus-visible:ring-2 group-focus-visible:ring-blue-600/40"
                style={{ left: `${percent}%`, transform: 'translate(-50%, -50%)' }}
              />
            </div>
          </div>

          <div className="relative h-4 mt-2 text-xs text-slate-500 dark:text-[#7D8796]">
            {ticks.map(({ value, left }) => (
              <span
                key={value}
                className="absolute"
                style={{
                  left: `${left}%`,
                  transform:
                    left < 4 ? 'translateX(0)' : left > 96 ? 'translateX(-100%)' : 'translateX(-50%)',
                }}
              >
                {symbol}
                {value.toLocaleString(locale)}
              </span>
            ))}
          </div>
        </div>
      </div>

              {/* Hosting Tenure */}
        
{/* Hosting Tenure */}
<div className="pt-5 border-t border-slate-200 dark:border-[#2A303A]">
  <div className="flex items-center justify-between mb-6">
    <div>
      <h4 className="text-sm font-medium text-slate-900 dark:text-[#F4F7FB]">
        Hosting tenure
      </h4>
      <p className="text-xs text-slate-500 dark:text-[#7D8796] mt-1">
        Choose your subscription duration
      </p>
    </div>

    <span className="px-3 py-1 rounded-lg bg-blue-50 dark:bg-[#1D222B] text-blue-600 dark:text-[#3979F5] text-sm font-semibold">
      {tenure} {tenure === 1 ? 'month' : 'months'}
    </span>
  </div>

  <div className="relative px-2">
    {/* Track */}
    <div className="relative h-2 rounded-full bg-slate-200 dark:bg-[#2A303A]">
      <div
        className="absolute left-0 top-0 h-full rounded-full bg-blue-600 dark:bg-[#3979F5]"
        style={{
          width: `${
            (TENURE_OPTIONS.indexOf(tenure) /
              (TENURE_OPTIONS.length - 1)) *
            100
          }%`,
        }}
      />
    </div>

    {/* Checkpoints */}
    <div className="flex justify-between -mt-1">
      {TENURE_OPTIONS.map((months) => {
        const selected = tenure === months;

        return (
          <button
            key={months}
            type="button"
            onClick={() => setTenure(months)}
            aria-pressed={selected}
            className={`flex flex-col items-center gap-2 text-xs cursor-pointer mt-[2rem] ${
              selected
                ? 'text-blue-600 dark:text-[#3979F5] font-semibold'
                : 'text-slate-500 dark:text-[#7D8796]'
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full border-2 ${
                selected
                  ? 'bg-blue-600 border-blue-600 dark:bg-[#3979F5] dark:border-[#3979F5]'
                  : 'bg-white border-slate-300 dark:bg-[#181C23] dark:border-[#7D8796]'
              }`}
            />
            {months} mo
          </button>
        );
      })}
    </div>
  </div>
</div>


      <div className="flex justify-between pt-2">
        <button
          onClick={() => setStep(2)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-[#2A303A] text-slate-700 dark:text-[#C7CDD6] hover:bg-slate-100 dark:hover:bg-[#1D222B] text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <button
          onClick={() => setStep(4)}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 dark:bg-[#3979F5] text-white rounded-xl hover:bg-blue-700 transition-all text-sm cursor-pointer"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default BudgetModal;