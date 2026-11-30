import { Check, X } from 'lucide-react';
import type { QuizStatus } from './ChallengeCard';

interface QuizFooterProps {
  status: QuizStatus;
  disabled: boolean;
  explanation?: string;
  onAction: () => void;
}

export function QuizFooter({ status, disabled, explanation, onAction }: QuizFooterProps) {
  const containerTheme =
    status === 'correct'
      ? 'bg-[#142D1A] border-[#58CC02]'
      : status === 'wrong'
        ? 'bg-[#33181D] border-[#FF4B4B]'
        : 'bg-[#131F24] border-[#26363F]';

  return (
    <footer
      className={`w-full border-t-2 px-4 py-4 sm:py-5 pb-safe shrink-0 transition-colors ${containerTheme}`}
    >
      <div className="max-w-[900px] mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Feedback Status Banner */}
        <div className="flex-1 min-w-0">
          {status === 'correct' && (
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] flex items-center justify-center shrink-0">
                <Check size={30} strokeWidth={3.5} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xl font-black tracking-wide text-[#58CC02] leading-tight">
                  Excelente!
                </p>
                {explanation && (
                  <p className="text-xs sm:text-sm font-bold text-emerald-100/90 mt-0.5 line-clamp-2">
                    {explanation}
                  </p>
                )}
              </div>
            </div>
          )}

          {status === 'wrong' && (
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#FF4B4B] border-b-4 border-[#CC2929] flex items-center justify-center shrink-0">
                <X size={30} strokeWidth={3.5} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xl font-black tracking-wide text-[#FF5E5E] leading-tight">
                  Quase lá!
                </p>
                {explanation && (
                  <p className="text-xs sm:text-sm font-bold text-rose-100/90 mt-0.5 line-clamp-2">
                    {explanation}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Wide Tactile Cartoon 3D Button */}
        <div className="sm:ml-auto shrink-0">
          {status === 'none' && (
            <button
              type="button"
              disabled={disabled}
              onClick={onAction}
              className={`w-full sm:w-auto sm:min-w-[200px] rounded-2xl border-2 border-b-[5px] py-4 px-8 font-display font-black uppercase tracking-wider text-base transition-all cursor-pointer ${
                disabled
                  ? 'bg-[#37464F] border-[#37464F] border-b-[#263238] text-[#52656D] cursor-not-allowed'
                  : 'bg-sky-500 border-sky-500 border-b-sky-600 text-white hover:bg-sky-400 active:border-b-2 active:translate-y-[3px]'
              }`}
            >
              VERIFICAR
            </button>
          )}

          {status === 'correct' && (
            <button
              type="button"
              onClick={onAction}
              className="w-full sm:w-auto sm:min-w-[200px] rounded-2xl border-2 border-[#58CC02] border-b-[5px] border-b-[#46A302] bg-[#58CC02] hover:bg-[#61DA06] text-white py-4 px-8 font-display font-black uppercase tracking-wider text-base active:border-b-2 active:translate-y-[3px] transition-all cursor-pointer"
            >
              CONTINUAR
            </button>
          )}

          {status === 'wrong' && (
            <button
              type="button"
              onClick={onAction}
              className="w-full sm:w-auto sm:min-w-[210px] rounded-2xl border-2 border-[#FF4B4B] border-b-[5px] border-b-[#CC2929] bg-[#FF4B4B] hover:bg-[#FF5F5F] text-white py-4 px-8 font-display font-black uppercase tracking-wider text-base active:border-b-2 active:translate-y-[3px] transition-all cursor-pointer"
            >
              TENTAR NOVAMENTE
            </button>
          )}

          {status === 'completed' && (
            <button
              type="button"
              onClick={onAction}
              className="w-full sm:w-auto sm:min-w-[200px] rounded-2xl border-2 border-[#58CC02] border-b-[5px] border-b-[#46A302] bg-[#58CC02] hover:bg-[#61DA06] text-white py-4 px-8 font-display font-black uppercase tracking-wider text-base active:border-b-2 active:translate-y-[3px] transition-all cursor-pointer"
            >
              CONTINUAR
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
