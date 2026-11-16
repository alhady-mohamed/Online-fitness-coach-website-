import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Calendar, CheckCircle2, X } from 'lucide-react';
import { TRAINING_PROGRAMS } from '../data/coachingData';

interface BookingModalProps {
  isOpen: boolean;
  initialProgramId: string;
  onClose: () => void;
}

const TIME_SLOTS = [
  'Tue · 9:00 AM PT',
  'Wed · 12:30 PM PT',
  'Thu · 4:00 PM PT',
  'Fri · 10:00 AM PT',
];

/**
 * Interactive Session Booking Modal triggered by Navbar "Book Session"
 * and individual program card CTAs.
 */
export function BookingModal({
  isOpen,
  initialProgramId,
  onClose,
}: BookingModalProps) {
  const [programId, setProgramId] = useState(initialProgramId);
  const [format, setFormat] = useState<'online' | 'studio'>('online');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setProgramId(initialProgramId);
    setConfirmed(false);
    setError('');
  }, [initialProgramId, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setConfirmed(true);
  };

  const selectedProgram =
    TRAINING_PROGRAMS.find((p) => p.id === programId) || TRAINING_PROGRAMS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg rounded-xl bg-[#162033] border border-white/15 p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <h2
                  id="booking-modal-title"
                  className="font-display text-3xl font-bold text-white"
                >
                  Book Your Coaching Session
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  30-minute consultation &amp; baseline assessment with Coach Marcus Vance.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmed ? (
              <div className="py-8 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#22c55e]/15 border border-[#22c55e]/40 flex items-center justify-center text-[#22c55e]">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  Session Reserved
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Confirmed for <span className="text-white font-semibold">{name}</span> on{' '}
                  <span className="text-[#22c55e] font-mono">{timeSlot}</span> (
                  {format === 'online' ? 'Video Call' : 'Los Angeles Studio'}) for{' '}
                  <span className="text-white font-medium">{selectedProgram.title}</span>.
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Calendar invite dispatched to {email}.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 px-6 py-2.5 text-sm font-semibold text-[#052e16] bg-[#22c55e] hover:bg-[#4ade80] rounded-lg transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="modal-program"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    Selected Program
                  </label>
                  <select
                    id="modal-program"
                    value={programId}
                    onChange={(e) => setProgramId(e.target.value)}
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
                  <span className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Consultation Format
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#0b1120] border border-white/10 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setFormat('online')}
                      className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        format === 'online'
                          ? 'bg-[#22c55e] text-[#052e16]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      1-on-1 Video Call
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormat('studio')}
                      className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        format === 'studio'
                          ? 'bg-[#22c55e] text-[#052e16]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      In-Studio (Los Angeles)
                    </button>
                  </div>
                </div>

                <div>
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#22c55e]" aria-hidden="true" />
                    <span>Available Times</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`px-3 py-2 text-xs font-mono rounded-lg border transition-colors text-left cursor-pointer ${
                          timeSlot === slot
                            ? 'bg-[#22c55e]/15 border-[#22c55e] text-white'
                            : 'bg-[#0b1120] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Blake"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0b1120] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22c55e]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@email.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0b1120] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22c55e]"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 text-xs font-medium text-rose-400"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-5 text-sm font-semibold text-[#052e16] bg-[#22c55e] hover:bg-[#4ade80] rounded-lg shadow-[0_0_24px_rgba(34,197,94,0.3)] transition-colors cursor-pointer"
                >
                  Confirm Session Slot
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
