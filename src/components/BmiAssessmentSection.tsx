import { useMemo, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Scale,
  TrendingUp,
} from 'lucide-react';
import { TRAINING_PROGRAMS } from '../data/coachingData';

export interface AssessmentProfile {
  bmi: number;
  category: string;
  goal: string;
  recommendedProgramId: string;
}

interface BmiAssessmentSectionProps {
  onApplyProfileToModal: (programId: string) => void;
}

type UnitSystem = 'metric' | 'imperial';
type ActivityLevel = 'sedentary' | 'moderate' | 'athletic';
type FitnessGoal = 'fat-loss' | 'recomp' | 'muscle-gain' | 'strength';

/**
 * Interactive BMI & Metabolic Calculator paired alongside a validated
 * Free Assessment & Contact request form.
 */
export function BmiAssessmentSection({
  onApplyProfileToModal,
}: BmiAssessmentSectionProps) {
  // Calculator state
  const [unit, setUnit] = useState<UnitSystem>('imperial');
  const [weightKg, setWeightKg] = useState(82);
  const [heightCm, setHeightCm] = useState(178);
  const [activity, setActivity] = useState<ActivityLevel>('moderate');
  const [goal, setGoal] = useState<FitnessGoal>('fat-loss');

  // Assessment form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedProgram, setSelectedProgram] = useState(
    TRAINING_PROGRAMS[1].id
  );
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Derived imperial values for seamless dual-unit UX
  const weightLbs = Math.round(weightKg * 2.20462);
  const totalInches = Math.round(heightCm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;

  const handleWeightChange = (val: number) => {
    if (Number.isNaN(val)) return;
    if (unit === 'metric') {
      setWeightKg(Math.min(180, Math.max(40, val)));
    } else {
      const clampedLbs = Math.min(395, Math.max(90, val));
      setWeightKg(clampedLbs / 2.20462);
    }
  };

  const handleHeightMetricChange = (val: number) => {
    if (Number.isNaN(val)) return;
    setHeightCm(Math.min(220, Math.max(140, val)));
  };

  const handleHeightInchesChange = (newFeet: number, newInches: number) => {
    const total = newFeet * 12 + newInches;
    const cm = Math.min(220, Math.max(140, total * 2.54));
    setHeightCm(cm);
  };

  const metrics = useMemo(() => {
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const roundedBmi = Number(bmi.toFixed(1));

    let category = 'Optimal Athletic Range';
    let statusTone = 'text-[#22c55e]';
    let StatusIcon = CheckCircle2;
    let recommendationNote =
      'Strong metabolic baseline for progressive strength or lean hypertrophy.';

    if (roundedBmi < 18.5) {
      category = 'Underweight · Mass Focus';
      statusTone = 'text-amber-400';
      StatusIcon = TrendingUp;
      recommendationNote =
        'Prioritize a structured caloric surplus (+300 kcal) with compound progressive overload.';
    } else if (roundedBmi >= 25 && roundedBmi < 30) {
      category = 'Elevated · Recomposition Focus';
      statusTone = 'text-amber-400';
      StatusIcon = Activity;
      recommendationNote =
        'High-protein caloric deficit (-400 kcal) paired with 3–4 weekly resistance sessions preserves muscle while trimming fat.';
    } else if (roundedBmi >= 30) {
      category = 'High Metabolic Priority';
      statusTone = 'text-orange-400';
      StatusIcon = AlertCircle;
      recommendationNote =
        'Low-impact joint-friendly strength work, daily step progression, and sustainable macro structure.';
    }

    // Estimate maintenance calories (Mifflin-St Jeor baseline average)
    const baseRmr = 10 * weightKg + 6.25 * heightCm - 5 * 32 + 5;
    const activityMultiplier =
      activity === 'sedentary' ? 1.35 : activity === 'moderate' ? 1.55 : 1.75;
    const maintenance = Math.round(baseRmr * activityMultiplier);

    const targetCalories =
      goal === 'fat-loss'
        ? maintenance - 450
        : goal === 'muscle-gain'
          ? maintenance + 300
          : maintenance;

    const proteinGrams = Math.round(weightKg * 2.0);

    const matchedProgramId =
      goal === 'fat-loss'
        ? 'weight-loss'
        : goal === 'muscle-gain'
          ? 'muscle-building'
          : goal === 'strength'
            ? 'strength-conditioning'
            : 'online-coaching';

    const matchedProgram =
      TRAINING_PROGRAMS.find((p) => p.id === matchedProgramId) ||
      TRAINING_PROGRAMS[0];

    return {
      bmi: roundedBmi,
      category,
      statusTone,
      StatusIcon,
      recommendationNote,
      maintenance,
      targetCalories,
      proteinGrams,
      matchedProgram,
    };
  }, [weightKg, heightCm, activity, goal]);

  const handleSyncToForm = () => {
    setSelectedProgram(metrics.matchedProgram.id);
    setNotes(
      `Profile: BMI ${metrics.bmi} (${metrics.category}) · Target ${metrics.targetCalories} kcal/day · Goal: ${goal}`
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const StatusIcon = metrics.StatusIcon;

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#0b1120] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-sm font-semibold tracking-wide text-[#22c55e]">
            Assessment &amp; Onboarding
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            Calculate Your Baseline &amp; Book Your Strategy Session
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Run a quick body-composition and calorie baseline check, then send your profile to
            Coach Marcus for a tailored 12-week roadmap.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive BMI & Daily Fuel Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-xl bg-[#162033] border border-white/10 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <Scale className="w-5 h-5 text-[#22c55e]" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-white">
                    BMI &amp; Calorie Baseline Tool
                  </h3>
                </div>

                {/* Unit toggle */}
                <div
                  role="group"
                  aria-label="Measurement Units"
                  className="inline-flex p-1 bg-[#0b1120] border border-white/10 rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => setUnit('imperial')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      unit === 'imperial'
                        ? 'bg-[#22c55e] text-[#052e16]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Imperial (lbs / ft)
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit('metric')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      unit === 'metric'
                        ? 'bg-[#22c55e] text-[#052e16]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Metric (kg / cm)
                  </button>
                </div>
              </div>

              {/* Weight & Height Sliders */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="weight-range"
                      className="text-sm font-medium text-slate-200"
                    >
                      Body Weight
                    </label>
                    <span className="font-mono tabular-nums text-sm font-semibold text-white">
                      {unit === 'metric'
                        ? `${Math.round(weightKg)} kg`
                        : `${weightLbs} lbs`}
                    </span>
                  </div>
                  <input
                    id="weight-range"
                    type="range"
                    min={unit === 'metric' ? 45 : 100}
                    max={unit === 'metric' ? 160 : 350}
                    value={unit === 'metric' ? Math.round(weightKg) : weightLbs}
                    onChange={(e) => handleWeightChange(Number(e.target.value))}
                    className="w-full vanguard-slider"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="height-range"
                      className="text-sm font-medium text-slate-200"
                    >
                      Height
                    </label>
                    <span className="font-mono tabular-nums text-sm font-semibold text-white">
                      {unit === 'metric'
                        ? `${Math.round(heightCm)} cm`
                        : `${feet}' ${inches}"`}
                    </span>
                  </div>
                  {unit === 'metric' ? (
                    <input
                      id="height-range"
                      type="range"
                      min={145}
                      max={215}
                      value={Math.round(heightCm)}
                      onChange={(e) =>
                        handleHeightMetricChange(Number(e.target.value))
                      }
                      className="w-full vanguard-slider"
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <select
                        aria-label="Height feet"
                        value={feet}
                        onChange={(e) =>
                          handleHeightInchesChange(
                            Number(e.target.value),
                            inches
                          )
                        }
                        className="w-full px-3 py-2 text-sm bg-[#0b1120] border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#22c55e]"
                      >
                        {[4, 5, 6, 7].map((f) => (
                          <option key={f} value={f}>
                            {f} ft
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="Height inches"
                        value={inches}
                        onChange={(e) =>
                          handleHeightInchesChange(feet, Number(e.target.value))
                        }
                        className="w-full px-3 py-2 text-sm bg-[#0b1120] border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#22c55e]"
                      >
                        {Array.from({ length: 12 }).map((_, i) => (
                          <option key={i} value={i}>
                            {i} in
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </div>

              {/* Activity & Primary Goal */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <span className="block text-sm font-medium text-slate-200 mb-2">
                    Training Frequency
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0b1120] border border-white/10 rounded-lg">
                    {(
                      [
                        { id: 'sedentary', label: '1–2x/wk' },
                        { id: 'moderate', label: '3–4x/wk' },
                        { id: 'athletic', label: '5+x/wk' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setActivity(opt.id)}
                        className={`py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activity === opt.id
                            ? 'bg-white/15 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="goal-select"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Primary Objective
                  </label>
                  <select
                    id="goal-select"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value as FitnessGoal)}
                    className="w-full px-3 py-2 text-sm bg-[#0b1120] border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#22c55e]"
                  >
                    <option value="fat-loss">Fat Loss &amp; Conditioning</option>
                    <option value="muscle-gain">Lean Muscle Gain</option>
                    <option value="strength">Max Strength &amp; Power</option>
                    <option value="recomp">Body Recomposition</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Live Computed Output Panel */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-[#0b1120] border border-white/10">
                  <span className="text-xs text-slate-400">Computed BMI</span>
                  <div className="mt-1 font-mono tabular-nums text-3xl font-semibold text-white">
                    {metrics.bmi}
                  </div>
                  <div
                    className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium ${metrics.statusTone}`}
                  >
                    <StatusIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{metrics.category}</span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[#0b1120] border border-white/10">
                  <span className="text-xs text-slate-400">Daily Target</span>
                  <div className="mt-1 font-mono tabular-nums text-3xl font-semibold text-white">
                    {metrics.targetCalories.toLocaleString()}
                  </div>
                  <span className="mt-1.5 block text-xs text-slate-400">
                    kcal/day · {metrics.proteinGrams}g protein
                  </span>
                </div>

                <div className="p-4 rounded-lg bg-[#0b1120] border border-white/10">
                  <span className="text-xs text-slate-400">Program Match</span>
                  <div className="mt-1 text-base font-semibold text-[#22c55e] leading-snug">
                    {metrics.matchedProgram.title}
                  </div>
                  <span className="mt-1 block text-xs text-slate-400">
                    {metrics.matchedProgram.cadence}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-300 leading-relaxed max-w-md">
                  {metrics.recommendationNote}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleSyncToForm}
                    className="px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Copy to Form
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onApplyProfileToModal(metrics.matchedProgram.id)
                    }
                    className="px-4 py-2 text-xs font-semibold text-[#052e16] bg-[#22c55e] hover:bg-[#4ade80] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book Match
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Quick Assessment & Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-xl bg-[#162033] border border-white/10 p-6 sm:p-8 flex flex-col justify-between"
          >
            {submitted ? (
              <div className="my-auto py-8 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#22c55e]/15 border border-[#22c55e]/40 flex items-center justify-center text-[#22c55e]">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-3xl font-bold text-white">
                  Assessment Request Received
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  Thanks, {fullName}. Coach Marcus will review your profile and email{' '}
                  <span className="text-white font-medium">{email}</span> within one business day
                  with available consultation times.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFullName('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Request Free 1-on-1 Assessment
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-400">
                    No pressure sales calls—leave with a clear training split and macro target.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-300 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#0b1120] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22c55e]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-300 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#0b1120] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22c55e]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-program"
                        className="block text-xs font-semibold text-slate-300 mb-1.5"
                      >
                        Program Interest
                      </label>
                      <select
                        id="contact-program"
                        value={selectedProgram}
                        onChange={(e) => setSelectedProgram(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#0b1120] border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#22c55e]"
                      >
                        {TRAINING_PROGRAMS.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title} (${p.quarterlyPrice}/mo)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-notes"
                        className="block text-xs font-semibold text-slate-300 mb-1.5"
                      >
                        Training Background &amp; Notes
                      </label>
                      <textarea
                        id="contact-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Current schedule, injuries, or equipment access..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#0b1120] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22c55e] resize-none"
                      />
                    </div>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="mt-4 flex items-center gap-2 text-xs font-medium text-rose-400"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.15 }}
                  className="mt-6 w-full py-3 px-5 text-sm font-semibold text-[#052e16] bg-[#22c55e] hover:bg-[#4ade80] rounded-lg shadow-[0_0_24px_rgba(34,197,94,0.3)] hover:shadow-[0_0_32px_rgba(34,197,94,0.5)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Request Free Assessment
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
