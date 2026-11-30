import { CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '../ui/Button';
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
      ? 'bg-[#122B18] border-[#58CC02]/45'
      : status === 'wrong'
        ? 'bg-[#2E161B] border-[#FF4B4B]/45'
        : 'bg-[#131F24] border-[#23323A]';

  return (
    <footer
      className={`w-full border-t-2 min-h-[100px] lg:h-[120px] px-4 py-4 pb-safe shrink-0 transition-colors ${containerTheme}`}
    >
      <div className="max-w-[1140px] h-full mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Status Message */}
        <div className="flex-1 min-w-0">
          {status === 'correct' && (
            <div className="flex items-start gap-3">
              <CheckCircle2
                size={28}
                strokeWidth={2.5}
                className="text-[#58CC02] shrink-0 mt-0.5"
              />
              <div className="min-w-0">
                <p className="font-display text-lg font-black text-[#58CC02] leading-tight">
                  Excelente postura!
                </p>
                {explanation && (
                  <p className="text-xs sm:text-sm font-medium text-emerald-100/85 mt-0.5 line-clamp-2">
                    {explanation}
                  </p>
                )}
              </div>
            </div>
          )}

          {status === 'wrong' && (
            <div className="flex items-start gap-3">
              <XCircle
                size={28}
                strokeWidth={2.5}
                className="text-[#FF4B4B] shrink-0 mt-0.5"
              />
              <div className="min-w-0">
                <p className="font-display text-lg font-black text-[#FF5E5E] leading-tight">
                  Quase lá — reveja a abordagem
                </p>
                {explanation && (
                  <p className="text-xs sm:text-sm font-medium text-rose-100/85 mt-0.5 line-clamp-2">
                    {explanation}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="sm:ml-auto shrink-0">
          {status === 'none' && (
            <Button
              variant="primary"
              size="lg"
              disabled={disabled}
              onClick={onAction}
              className="w-full sm:w-auto sm:min-w-[180px]"
            >
              Verificar
            </Button>
          )}

          {status === 'correct' && (
            <Button
              variant="success"
              size="lg"
              onClick={onAction}
              className="w-full sm:w-auto sm:min-w-[180px]"
            >
              Continuar
            </Button>
          )}

          {status === 'wrong' && (
            <Button
              variant="danger"
              size="lg"
              onClick={onAction}
              className="w-full sm:w-auto sm:min-w-[200px]"
            >
              Tentar Novamente
            </Button>
          )}

          {status === 'completed' && (
            <Button
              variant="success"
              size="lg"
              onClick={onAction}
              className="w-full sm:w-auto sm:min-w-[180px]"
            >
              Continuar
            </Button>
          )}
        </div>
      </div>
    </footer>
  );
}
