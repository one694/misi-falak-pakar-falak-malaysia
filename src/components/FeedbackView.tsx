import React, { useMemo, useState } from 'react';
import {
  MessageSquareHeart,
  Star,
  CheckCircle2,
  AlertCircle,
  Send,
  Copy,
  Download,
  Info,
  RotateCcw,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  FeedbackFormState,
  FeedbackLikertKey,
  Language,
  MissionId,
} from '../types/falak';
import { TRANSLATIONS } from '../data/translations';
import { FEEDBACK_ENDPOINT_URL } from '../config/feedbackConfig';

export type FeedbackSubmitPhase =
  | 'idle'
  | 'submitting'
  | 'submitted_remote'
  | 'not_connected'
  | 'remote_error';

interface FeedbackViewProps {
  language: Language;
  formState: FeedbackFormState;
  submitPhase: FeedbackSubmitPhase;
  onChangeForm: (updater: (prev: FeedbackFormState) => FeedbackFormState) => void;
  onChangePhase: (phase: FeedbackSubmitPhase) => void;
  onResetForm: () => void;
}

const LIKERT_KEYS: FeedbackLikertKey[] = [
  'strongly_agree',
  'agree',
  'neutral',
  'disagree',
  'strongly_disagree',
];

export const FeedbackView: React.FC<FeedbackViewProps> = ({
  language,
  formState,
  submitPhase,
  onChangeForm,
  onChangePhase,
  onResetForm,
}) => {
  const t = TRANSLATIONS[language].feedbackPage;
  const [hoverStar, setHoverStar] = useState<number | null>(null);
  const [showValidationErrors, setShowValidationErrors] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const missingFields = useMemo(() => {
    return {
      q1: formState.overallRating === null,
      q2: formState.designRating === null,
      q3: formState.contentRating === null,
      q4: formState.interactiveRating === null,
      q5: formState.learningRating === null,
      q6: formState.favoriteMission === null,
    };
  }, [formState]);

  const hasMissing = Object.values(missingFields).some(Boolean);
  const isLocked = submitPhase === 'submitting' || submitPhase === 'submitted_remote';

  const buildFormattedSummaryText = () => {
    const starText = formState.overallRating
      ? t.starLabels[formState.overallRating as 1 | 2 | 3 | 4 | 5]
      : '-';
    const likertText = (val: FeedbackLikertKey | null) =>
      val ? t.likertOptions[val] : '-';
    const missionText = formState.favoriteMission
      ? t.missionOptions[formState.favoriteMission]
      : '-';

    return [
      `MISI FALAK: PAKAR FALAK MALAYSIA — ${t.pageTitle}`,
      `Date: ${new Date().toISOString()}`,
      `Language: ${language.toUpperCase()}`,
      '----------------------------------------',
      `1. ${t.q1Title}\n   -> ${starText}`,
      `2. ${t.q2Title}\n   -> ${likertText(formState.designRating)}`,
      `3. ${t.q3Title}\n   -> ${likertText(formState.contentRating)}`,
      `4. ${t.q4Title}\n   -> ${likertText(formState.interactiveRating)}`,
      `5. ${t.q5Title}\n   -> ${likertText(formState.learningRating)}`,
      `6. ${t.q6Title}\n   -> ${missionText}`,
      `7. ${t.q7Title}\n   -> ${formState.comments.trim() || '-'}`,
    ].join('\n\n');
  };

  const buildJsonPayload = () => ({
    application: 'MISI FALAK: PAKAR FALAK MALAYSIA',
    submittedAt: new Date().toISOString(),
    interfaceLanguage: language,
    responses: {
      overallRating: formState.overallRating,
      designRating: formState.designRating,
      contentRating: formState.contentRating,
      interactiveRating: formState.interactiveRating,
      learningRating: formState.learningRating,
      favoriteMission: formState.favoriteMission,
      comments: formState.comments.trim(),
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    if (hasMissing) {
      setShowValidationErrors(true);
      const firstErrorEl = document.querySelector('[data-feedback-error="true"]');
      if (firstErrorEl) {
        firstErrorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setShowValidationErrors(false);
    setCopySuccess(false);
    setDownloadSuccess(false);

    if (!FEEDBACK_ENDPOINT_URL) {
      onChangePhase('not_connected');
      return;
    }

    onChangePhase('submitting');
    try {
      const response = await fetch(FEEDBACK_ENDPOINT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildJsonPayload()),
      });

      if (!response.ok) {
        onChangePhase('remote_error');
        return;
      }

      onChangePhase('submitted_remote');
    } catch {
      onChangePhase('remote_error');
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedSummaryText());
      setCopySuccess(true);
    } catch {
      // Fallback copy method if clipboard API is restricted
      const textarea = document.createElement('textarea');
      textarea.value = buildFormattedSummaryText();
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopySuccess(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleDownloadFile = (format: 'txt' | 'json') => {
    const content =
      format === 'json'
        ? JSON.stringify(buildJsonPayload(), null, 2)
        : buildFormattedSummaryText();
    const mime = format === 'json' ? 'application/json' : 'text/plain;charset=utf-8';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `misi-falak-feedback.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadSuccess(true);
  };

  const activeStarDisplay = hoverStar ?? formState.overallRating;

  const likertQuestions: {
    num: number;
    field: 'designRating' | 'contentRating' | 'interactiveRating' | 'learningRating';
    title: string;
    isMissing: boolean;
  }[] = [
    { num: 2, field: 'designRating', title: t.q2Title, isMissing: missingFields.q2 },
    { num: 3, field: 'contentRating', title: t.q3Title, isMissing: missingFields.q3 },
    { num: 4, field: 'interactiveRating', title: t.q4Title, isMissing: missingFields.q4 },
    { num: 5, field: 'learningRating', title: t.q5Title, isMissing: missingFields.q5 },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Header & Introduction */}
      <div className="space-y-4 border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#E6C767]">
          <MessageSquareHeart className="h-4 w-4" />
          <span>{TRANSLATIONS[language].nav.feedback}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
          {t.pageTitle}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-slate-200">{t.intro}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
          <span>{t.requiredNote}</span>
          <span aria-hidden="true">·</span>
          <span>{t.privacyNote}</span>
        </div>
      </div>

      {/* Remote Submission Success Panel */}
      {submitPhase === 'submitted_remote' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          role="status"
          className="rounded-2xl border border-emerald-500/45 bg-emerald-950/35 p-6 sm:p-8 space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-400 mt-0.5" />
            <div className="space-y-2">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-emerald-200">
                {t.thankYouTitle}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-100">
                {t.thankYouMessage}
              </p>
            </div>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setShowValidationErrors(false);
                onResetForm();
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#0F1B33] px-4 py-2 text-xs sm:text-sm font-medium text-[#F8E7A1] hover:border-[#D4AF37]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{t.resetFormBtn}</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* Feedback Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Validation Error Summary */}
        {showValidationErrors && hasMissing && (
          <div
            role="alert"
            className="rounded-xl border border-amber-500/45 bg-amber-950/35 p-4 flex items-start gap-3 text-sm text-amber-100"
          >
            <AlertCircle className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
            <span>{t.validationSummary}</span>
          </div>
        )}

        {/* Question 1: Overall Star Rating (1–5) */}
        <div
          data-feedback-error={showValidationErrors && missingFields.q1 ? 'true' : 'false'}
          className={`rounded-xl border bg-[#0D172A] p-6 space-y-4 transition-colors ${
            showValidationErrors && missingFields.q1
              ? 'border-amber-500/60'
              : 'border-slate-800'
          }`}
        >
          <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular text-slate-400">
            <span>
              {t.questionPrefix} 01 · {t.requiredTag}
            </span>
            {formState.overallRating && (
              <span className="text-[#E6C767] font-semibold">
                {formState.overallRating} / 5 {t.starShort}
              </span>
            )}
          </div>

          <h2 className="text-base sm:text-lg font-semibold text-[#F4F1EA]">{t.q1Title}</h2>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
            {([1, 2, 3, 4, 5] as const).map((star) => {
              const filled = activeStarDisplay !== null && star <= activeStarDisplay;
              const selected = formState.overallRating === star;
              return (
                <button
                  key={star}
                  type="button"
                  disabled={isLocked}
                  aria-label={t.starLabels[star]}
                  aria-pressed={selected}
                  onMouseEnter={() => !isLocked && setHoverStar(star)}
                  onMouseLeave={() => setHoverStar(null)}
                  onClick={() =>
                    onChangeForm((prev) => ({ ...prev, overallRating: star }))
                  }
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all ${
                    filled
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E6C767]'
                      : 'border-slate-800 bg-[#070D19] text-slate-500 hover:border-slate-600 hover:text-slate-300'
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  <Star
                    className="h-6 w-6 transition-transform"
                    fill={filled ? '#D4AF37' : 'none'}
                  />
                </button>
              );
            })}
          </div>

          <div className="min-h-[20px] text-xs sm:text-sm font-medium text-[#E6C767]">
            {activeStarDisplay
              ? t.starLabels[activeStarDisplay as 1 | 2 | 3 | 4 | 5]
              : ''}
          </div>

          {showValidationErrors && missingFields.q1 && (
            <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{t.fieldRequiredError}</span>
            </div>
          )}
        </div>

        {/* Questions 2–5: 5-Point Likert Scale */}
        {likertQuestions.map((q) => {
          const currentVal = formState[q.field];
          const hasErr = showValidationErrors && q.isMissing;
          return (
            <div
              key={q.field}
              data-feedback-error={hasErr ? 'true' : 'false'}
              className={`rounded-xl border bg-[#0D172A] p-6 space-y-4 transition-colors ${
                hasErr ? 'border-amber-500/60' : 'border-slate-800'
              }`}
            >
              <div className="text-xs font-mono-tabular text-slate-400">
                {t.questionPrefix} 0{q.num} · {t.requiredTag}
              </div>
              <h2 className="text-base sm:text-lg font-semibold text-[#F4F1EA]">{q.title}</h2>

              <div className="grid gap-2.5 sm:grid-cols-5">
                {LIKERT_KEYS.map((key) => {
                  const active = currentVal === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={isLocked}
                      aria-pressed={active}
                      onClick={() =>
                        onChangeForm((prev) => ({ ...prev, [q.field]: key }))
                      }
                      className={`rounded-lg border px-3 py-3 text-xs sm:text-sm font-medium text-center transition-colors ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
                          : 'border-slate-800 bg-[#070D19]/85 text-slate-300 hover:border-slate-600 hover:text-white'
                      } disabled:opacity-60 disabled:cursor-not-allowed`}
                    >
                      {t.likertOptions[key]}
                    </button>
                  );
                })}
              </div>

              {hasErr && (
                <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>{t.fieldRequiredError}</span>
                </div>
              )}
            </div>
          );
        })}

        {/* Question 6: Most Interesting Mission */}
        <div
          data-feedback-error={showValidationErrors && missingFields.q6 ? 'true' : 'false'}
          className={`rounded-xl border bg-[#0D172A] p-6 space-y-4 transition-colors ${
            showValidationErrors && missingFields.q6
              ? 'border-amber-500/60'
              : 'border-slate-800'
          }`}
        >
          <div className="text-xs font-mono-tabular text-slate-400">
            {t.questionPrefix} 06 · {t.requiredTag}
          </div>
          <h2 className="text-base sm:text-lg font-semibold text-[#F4F1EA]">{t.q6Title}</h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {([1, 2, 3, 4] as MissionId[]).map((mId) => {
              const active = formState.favoriteMission === mId;
              return (
                <button
                  key={mId}
                  type="button"
                  disabled={isLocked}
                  aria-pressed={active}
                  onClick={() =>
                    onChangeForm((prev) => ({ ...prev, favoriteMission: mId }))
                  }
                  className={`rounded-lg border px-4 py-3 text-start text-sm font-medium transition-colors flex items-center justify-between gap-2 ${
                    active
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8E7A1]'
                      : 'border-slate-800 bg-[#070D19]/85 text-slate-300 hover:border-slate-600 hover:text-white'
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  <span>{t.missionOptions[mId]}</span>
                  {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6C767]" />}
                </button>
              );
            })}
          </div>

          {showValidationErrors && missingFields.q6 && (
            <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{t.fieldRequiredError}</span>
            </div>
          )}
        </div>

        {/* Question 7: Suggestions & Comments (Optional) */}
        <div className="rounded-xl border border-slate-800 bg-[#0D172A] p-6 space-y-3">
          <div className="text-xs font-mono-tabular text-slate-400">
            {t.questionPrefix} 07 · {t.optionalTag}
          </div>
          <label
            htmlFor="feedback-comments-input"
            className="block text-base sm:text-lg font-semibold text-[#F4F1EA]"
          >
            {t.q7Title}
          </label>
          <textarea
            id="feedback-comments-input"
            rows={4}
            disabled={isLocked}
            maxLength={1500}
            value={formState.comments}
            onChange={(e) =>
              onChangeForm((prev) => ({ ...prev, comments: e.target.value }))
            }
            placeholder={t.q7Placeholder}
            className="w-full rounded-lg border border-slate-700 bg-[#070D19] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none disabled:opacity-60"
          />
        </div>

        {/* Submit Button Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            disabled={isLocked}
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#D4AF37] px-6 py-3.5 text-sm sm:text-base font-bold text-[#070D19] transition-colors hover:bg-[#E6C767] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            <Send className="h-4 w-4" />
            <span>
              {submitPhase === 'submitting'
                ? t.submittingBtn
                : submitPhase === 'submitted_remote'
                ? t.submittedBtn
                : t.submitBtn}
            </span>
          </button>
        </div>
      </form>

      {/* Endpoint Not Connected Notice + Local Copy/Export Alternatives */}
      {submitPhase === 'not_connected' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          role="status"
          className="rounded-2xl border border-[#D4AF37]/45 bg-[#0B1426] p-6 sm:p-7 space-y-5"
        >
          <div className="flex items-start gap-3">
            <Info className="h-6 w-6 shrink-0 text-[#E6C767] mt-0.5" />
            <div className="space-y-2">
              <h2 className="text-base sm:text-lg font-semibold text-[#F8E7A1]">
                {t.endpointNotConnectedTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                {t.endpointNotConnectedBody}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#070D19] p-4 space-y-2">
            <div className="text-xs font-semibold text-[#E6C767]">{t.previewHeading}</div>
            <pre className="whitespace-pre-wrap text-xs leading-relaxed text-slate-300 font-sans">
              {buildFormattedSummaryText()}
            </pre>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#070D19] hover:bg-[#E6C767]"
            >
              <Copy className="h-4 w-4" />
              <span>{t.copyBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => handleDownloadFile('txt')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1B33] px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:border-[#D4AF37]"
            >
              <Download className="h-4 w-4" />
              <span>{t.downloadTxtBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => handleDownloadFile('json')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1B33] px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:border-[#D4AF37]"
            >
              <Download className="h-4 w-4" />
              <span>{t.downloadJsonBtn}</span>
            </button>
          </div>

          {copySuccess && (
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{t.copiedConfirm}</span>
            </div>
          )}
          {downloadSuccess && (
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{t.downloadedConfirm}</span>
            </div>
          )}
        </motion.div>
      )}

      {/* Remote Submission Error Notice + Retry & Copy/Export Fallback */}
      {submitPhase === 'remote_error' && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/45 bg-rose-950/25 p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-6 w-6 shrink-0 text-rose-400 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-rose-200">{t.endpointErrorTitle}</h2>
              <p className="text-sm text-slate-200">{t.endpointErrorBody}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={(e) => handleSubmit(e as unknown as React.FormEvent)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#070D19] hover:bg-[#E6C767]"
            >
              <Send className="h-4 w-4" />
              <span>{t.retrySubmitBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1B33] px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:border-[#D4AF37]"
            >
              <Copy className="h-4 w-4" />
              <span>{t.copyBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => handleDownloadFile('txt')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1B33] px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:border-[#D4AF37]"
            >
              <Download className="h-4 w-4" />
              <span>{t.downloadTxtBtn}</span>
            </button>
          </div>

          {copySuccess && (
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{t.copiedConfirm}</span>
            </div>
          )}
          {downloadSuccess && (
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{t.downloadedConfirm}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
