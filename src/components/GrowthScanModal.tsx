import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BarChart3, CheckCircle2, Sparkles, Target, X, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { trackEvent } from '../lib/analytics';

type GrowthScanModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onRequestContact: () => void;
};

type Question = {
  id: string;
  question: string;
  options: Array<{
    label: string;
    score: number;
  }>;
};

const questions: Question[] = [
  {
    id: 'site',
    question: 'Sua empresa possui site próprio?',
    options: [
      { label: 'Sim, atualizado', score: 16 },
      { label: 'Sim, mas precisa melhorar', score: 9 },
      { label: 'Não tenho site', score: 2 },
      { label: 'Tenho apenas redes sociais', score: 4 }
    ]
  },
  {
    id: 'google',
    question: 'Sua empresa aparece bem no Google?',
    options: [
      { label: 'Sim, aparecemos bem', score: 16 },
      { label: 'Aparecemos pouco', score: 8 },
      { label: 'Não sei', score: 5 },
      { label: 'Quase não aparecemos', score: 2 }
    ]
  },
  {
    id: 'data',
    question: 'Você acompanha os dados do seu marketing?',
    options: [
      { label: 'Sim, uso GA4/Search Console/relatórios', score: 16 },
      { label: 'Acompanho parcialmente', score: 10 },
      { label: 'Não acompanho', score: 3 },
      { label: 'Não sei por onde começar', score: 2 }
    ]
  },
  {
    id: 'traffic',
    question: 'Você investe em tráfego pago?',
    options: [
      { label: 'Sim, com estratégia', score: 16 },
      { label: 'Sim, mas sem clareza de resultado', score: 8 },
      { label: 'Já investi e parei', score: 5 },
      { label: 'Nunca investi', score: 4 }
    ]
  },
  {
    id: 'automation',
    question: 'Sua empresa já usa automação ou IA?',
    options: [
      { label: 'Sim, de forma estruturada', score: 16 },
      { label: 'Uso algumas ferramentas', score: 10 },
      { label: 'Ainda não uso', score: 3 },
      { label: 'Quero entender melhor', score: 5 }
    ]
  },
  {
    id: 'goal',
    question: 'Qual seu principal objetivo agora?',
    options: [
      { label: 'Gerar mais leads', score: 12 },
      { label: 'Melhorar meu site', score: 12 },
      { label: 'Aparecer melhor no Google', score: 12 },
      { label: 'Automatizar processos', score: 12 },
      { label: 'Criar um sistema ou aplicativo', score: 12 },
      { label: 'Organizar minha estratégia digital', score: 12 }
    ]
  }
];

function getLevel(score: number) {
  if (score <= 35) return 'Presença digital inicial';
  if (score <= 60) return 'Base digital em desenvolvimento';
  if (score <= 80) return 'Estrutura digital em evolução';
  return 'Operação digital avançada';
}

function getRecommendation(answers: Record<string, string>) {
  if (answers.goal === 'Criar um sistema ou aplicativo') {
    return 'Aplicativos Mobile ou Soluções em Nuvem';
  }

  if (answers.site === 'Não tenho site' || answers.site === 'Sim, mas precisa melhorar' || answers.site === 'Tenho apenas redes sociais') {
    return 'Criação de Sites + SEO';
  }

  if (answers.google === 'Aparecemos pouco' || answers.google === 'Quase não aparecemos' || answers.goal === 'Aparecer melhor no Google') {
    return 'SEO e Estratégia Digital';
  }

  if (answers.traffic === 'Sim, mas sem clareza de resultado' || answers.traffic === 'Já investi e parei' || answers.goal === 'Gerar mais leads') {
    return 'Tráfego Pago + Mensuração';
  }

  if (answers.automation === 'Ainda não uso' || answers.automation === 'Quero entender melhor' || answers.goal === 'Automatizar processos') {
    return 'Automação com IA';
  }

  return 'Estratégia Digital Integrada';
}

export default function GrowthScanModal({ isOpen, onClose, onRequestContact }: GrowthScanModalProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const currentQuestion = questions[currentStep];
  const isComplete = hasStarted && Object.keys(answers).length === questions.length;
  const progress = hasStarted ? Math.round(((Math.min(currentStep + 1, questions.length)) / questions.length) * 100) : 0;

  const result = useMemo(() => {
    const total = questions.reduce((sum, question) => {
      const selected = question.options.find((option) => option.label === answers[question.id]);
      return sum + (selected?.score || 0);
    }, 0);
    const score = Math.min(100, Math.max(0, Math.round(total)));
    const level = getLevel(score);
    const recommendedService = getRecommendation(answers);

    return {
      score,
      level,
      recommendedService,
      mainGoal: answers.goal || ''
    };
  }, [answers]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setHasStarted(false);
      setCurrentStep(0);
      setAnswers({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const startScan = () => {
    setHasStarted(true);
    trackEvent('growthscan_start');
  };

  const selectAnswer = (answer: string) => {
    const nextAnswers = {
      ...answers,
      [currentQuestion.id]: answer
    };

    setAnswers(nextAnswers);
    trackEvent('growthscan_answer', {
      question: currentQuestion.id,
      answer
    });

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
      return;
    }

    const completedScore = Math.min(100, Math.max(0, Math.round(questions.reduce((sum, question) => {
      const selected = question.options.find((option) => option.label === nextAnswers[question.id]);
      return sum + (selected?.score || 0);
    }, 0))));
    const completedLevel = getLevel(completedScore);
    const completedRecommendation = getRecommendation(nextAnswers);

    trackEvent('growthscan_complete', {
      score: completedScore,
      level: completedLevel,
      recommended_service: completedRecommendation,
      main_goal: nextAnswers.goal
    });
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      return;
    }

    setHasStarted(false);
  };

  const handleContactClick = () => {
    trackEvent('growthscan_cta_click', {
      score: result.score,
      level: result.level,
      recommended_service: result.recommendedService,
      main_goal: result.mainGoal
    });
    onRequestContact();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="GrowthScan"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative flex max-h-[calc(100vh-48px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl dark:bg-slate-950"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#fd3661] via-rose-400 to-sky-400" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar GrowthScan"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-600 shadow-sm transition-colors hover:border-[#fd3661] hover:text-[#fd3661] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto px-5 pb-6 pt-8 sm:px-8 sm:pb-8 sm:pt-10">
          {!hasStarted && (
            <div className="flex flex-col gap-7">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fd3661]/10 text-[#fd3661]">
                <Sparkles className="h-7 w-7" />
              </div>
              <div className="flex flex-col gap-4 pr-10">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#fd3661]">Análise interativa</p>
                <h2 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white">GrowthScan</h2>
                <p className="text-xl font-semibold leading-snug text-slate-800 dark:text-slate-100">
                  Descubra onde sua empresa pode estar perdendo crescimento.
                </p>
                <p className="text-base leading-relaxed text-slate-500 dark:text-slate-400">
                  Responda algumas perguntas rápidas e receba uma leitura inicial sobre site, SEO, tráfego, automação, IA e presença digital.
                </p>
              </div>
              <button
                type="button"
                onClick={startScan}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#fd3661] px-6 text-base font-bold text-white shadow-lg shadow-[#fd3661]/25 transition-all hover:bg-red-600 active:scale-[0.98] sm:w-fit"
              >
                Iniciar análise
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          )}

          {hasStarted && !isComplete && currentQuestion && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 pr-10">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fd3661]/10 text-[#fd3661]">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-400">GrowthScan</p>
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    Pergunta {currentStep + 1} de {questions.length}
                  </p>
                </div>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-full rounded-full bg-[#fd3661] transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>

              <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-black leading-tight text-slate-950 dark:text-white sm:text-3xl">
                  {currentQuestion.question}
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => selectAnswer(option.label)}
                      className="group flex min-h-14 items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-bold text-slate-800 transition-all hover:border-[#fd3661] hover:bg-white hover:text-[#fd3661] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-900/70"
                    >
                      <span>{option.label}</span>
                      <ArrowRight className="h-4 w-4 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={goBack}
                className="flex w-fit items-center gap-2 rounded-lg px-1 text-sm font-bold text-slate-500 transition-colors hover:text-[#fd3661] dark:text-slate-400"
              >
                <ArrowLeft className="h-4 w-4" />
                Voltar
              </button>
            </div>
          )}

          {isComplete && (
            <div className="flex flex-col gap-7">
              <div className="flex items-start gap-4 pr-10">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[#fd3661]/10 text-[#fd3661]">
                  <BarChart3 className="h-7 w-7" />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#fd3661]">Resultado</p>
                  <h2 className="text-3xl font-black leading-tight text-slate-950 dark:text-white">
                    Seu diagnóstico inicial está pronto
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[180px_1fr]">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">GrowthScore</p>
                  <p className="mt-2 text-5xl font-black text-[#fd3661]">{result.score}</p>
                  <p className="text-sm font-bold text-slate-500">/100</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <CheckCircle2 className="h-5 w-5 text-[#fd3661]" />
                    <span>{result.level}</span>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl bg-[#fd3661]/10 p-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <Zap className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#fd3661]" />
                    <span>
                      Prioridade recomendada: <strong>{result.recommendedService}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-base leading-relaxed text-slate-500 dark:text-slate-400">
                Essa é uma leitura inicial. Para uma análise mais precisa, nossa equipe pode avaliar seu cenário e indicar o melhor caminho de crescimento.
              </p>

              <button
                type="button"
                onClick={handleContactClick}
                className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#fd3661] px-6 py-3 text-base font-bold text-white shadow-lg shadow-[#fd3661]/25 transition-all hover:bg-red-600 active:scale-[0.98] sm:w-fit"
              >
                Quero receber minha análise completa
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
