"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import {
  personalities,
  questions,
  tieBreakOrder,
  type PersonalityKey,
} from "./quiz-data";

type Stage = "intro" | "quiz" | "result";

function getRankedPersonalities(answers: PersonalityKey[]) {
  const scoreMap = tieBreakOrder.reduce<Record<PersonalityKey, number>>(
    (accumulator, key) => {
      accumulator[key] = 0;
      return accumulator;
    },
    {} as Record<PersonalityKey, number>,
  );

  answers.forEach((answer) => {
    scoreMap[answer] += 1;
  });

  return [...tieBreakOrder].sort((left, right) => {
    const scoreDifference = scoreMap[right] - scoreMap[left];
    if (scoreDifference !== 0) {
      return scoreDifference;
    }

    return tieBreakOrder.indexOf(left) - tieBreakOrder.indexOf(right);
  });
}

export function QuizExperience() {
  const [stage, setStage] = useState<Stage>("intro");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<PersonalityKey[]>([]);

  const rankedResults = useMemo(() => getRankedPersonalities(answers), [answers]);
  const primary = personalities[rankedResults[0] ?? "boldExplorer"];
  const secondary = personalities[rankedResults[1] ?? "smoothOperator"];

  const currentQuestion = questions[questionIndex];
  const progress = ((questionIndex + 1) / questions.length) * 100;

  const handleStart = () => {
    setStage("quiz");
    setQuestionIndex(0);
    setAnswers([]);
  };

  const handleAnswer = (personality: PersonalityKey) => {
    const updatedAnswers = [...answers, personality];
    setAnswers(updatedAnswers);

    if (questionIndex === questions.length - 1) {
      setStage("result");
      return;
    }

    setQuestionIndex((previous) => previous + 1);
  };

  const handleRetake = () => {
    setStage("intro");
    setQuestionIndex(0);
    setAnswers([]);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(241,144,89,0.24),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(126,203,194,0.28),_transparent_26%),linear-gradient(180deg,_#fff9f2,_#fff0e0)] text-[var(--ink)]">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-10">
        <header className="mb-6 flex items-center justify-between rounded-full border border-[rgba(72,43,31,0.08)] bg-[rgba(255,250,244,0.8)] px-4 py-3 shadow-[0_12px_30px_rgba(115,62,33,0.08)] backdrop-blur md:px-6">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
              NovaBrew Prototype
            </p>
            <p className="font-serif text-lg text-[var(--ink)]">Coffee Taste Profile Quiz</p>
          </div>
          <div className="hidden text-right md:block">
            <p className="text-sm text-[var(--muted)]">Playful, shareable, and brand-forward</p>
            <p className="text-sm text-[var(--muted)]">Built from your requirements doc</p>
          </div>
        </header>

        {stage === "intro" ? (
          <section className="grid flex-1 items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[32px] border border-[rgba(72,43,31,0.08)] bg-[rgba(255,250,244,0.82)] p-8 shadow-[0_26px_70px_rgba(115,62,33,0.12)] backdrop-blur md:p-12">
              <p className="mb-3 inline-flex rounded-full bg-[rgba(240,138,72,0.16)] px-4 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                Find your coffee character
              </p>
              <h1 className="max-w-2xl font-serif text-5xl leading-none sm:text-6xl">
                Build a more personal first impression, one result at a time.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                This six-question NovaBrew quiz uses playful pop-culture signals to uncover
                a subscriber&apos;s primary and secondary coffee personality, then connects that
                identity to a coffee pairing that feels actually worth sharing.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[24px] border border-[rgba(72,43,31,0.08)] bg-white/70 p-4">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Format
                  </p>
                  <p className="mt-2 text-lg font-semibold">Primary + Secondary result</p>
                </div>
                <div className="rounded-[24px] border border-[rgba(72,43,31,0.08)] bg-white/70 p-4">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Tone
                  </p>
                  <p className="mt-2 text-lg font-semibold">Warm, playful, premium</p>
                </div>
                <div className="rounded-[24px] border border-[rgba(72,43,31,0.08)] bg-white/70 p-4">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Promise
                  </p>
                  <p className="mt-2 text-lg font-semibold">A moment that says “we get you”</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStart}
                className="mt-10 inline-flex items-center rounded-full bg-[linear-gradient(135deg,var(--accent),#9f431f)] px-7 py-4 text-base font-semibold text-white shadow-[0_14px_28px_rgba(159,67,31,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_32px_rgba(159,67,31,0.35)]"
              >
                Start the quiz
              </button>
            </div>

            <aside className="grid gap-4">
              {tieBreakOrder.map((key) => {
                const personality = personalities[key];
                return (
                  <div
                    key={personality.key}
                    className="rounded-[28px] border border-[rgba(72,43,31,0.08)] bg-[rgba(255,255,255,0.72)] p-5 shadow-[0_18px_40px_rgba(115,62,33,0.08)]"
                  >
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                      {personality.vibe}
                    </p>
                    <h2 className="mt-2 font-serif text-2xl">{personality.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {personality.description}
                    </p>
                  </div>
                );
              })}
            </aside>
          </section>
        ) : null}

        {stage === "quiz" ? (
          <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center">
            <div className="rounded-[34px] border border-[rgba(72,43,31,0.08)] bg-[rgba(255,250,244,0.86)] p-6 shadow-[0_26px_70px_rgba(115,62,33,0.12)] backdrop-blur md:p-8">
              <div className="mb-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                      Question {questionIndex + 1} of {questions.length}
                    </p>
                    <h1 className="mt-2 font-serif text-3xl leading-tight md:text-4xl">
                      {currentQuestion.prompt}
                    </h1>
                  </div>
                  <div className="hidden rounded-full bg-[rgba(125,201,192,0.16)] px-4 py-2 text-sm font-medium text-[var(--muted)] md:block">
                    Pick the answer that feels most like you
                  </div>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-[rgba(72,43,31,0.08)]">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#f08a48,#7dc9c0)] transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="grid gap-4">
                {currentQuestion.answers.map((answer, index) => (
                  <button
                    key={`${currentQuestion.prompt}-${answer.text}`}
                    type="button"
                    onClick={() => handleAnswer(answer.personality)}
                    className="group rounded-[26px] border border-[rgba(72,43,31,0.1)] bg-white/80 px-5 py-5 text-left shadow-[0_12px_30px_rgba(115,62,33,0.06)] transition duration-200 hover:-translate-y-0.5 hover:border-[rgba(240,138,72,0.35)] hover:bg-[rgba(255,245,237,1)] hover:shadow-[0_18px_34px_rgba(115,62,33,0.12)] md:px-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[rgba(240,138,72,0.14)] text-sm font-semibold text-[var(--accent)] transition group-hover:bg-[rgba(240,138,72,0.2)]">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <p className="text-lg leading-7 text-[var(--ink)]">{answer.text}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {stage === "result" ? (
          <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center">
            <div className="rounded-[34px] border border-[rgba(72,43,31,0.08)] bg-[rgba(255,250,244,0.88)] p-6 shadow-[0_26px_70px_rgba(115,62,33,0.12)] backdrop-blur md:p-8">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Your coffee profile is in
              </p>
              <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-5">
                  <div className="rounded-[28px] border border-[rgba(72,43,31,0.08)] bg-white/80 p-6 shadow-[0_12px_30px_rgba(115,62,33,0.06)]">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                      Primary result
                    </p>
                    <h1 className="mt-2 font-serif text-4xl md:text-5xl">{primary.name}</h1>
                    <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
                      {primary.description}
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-[28px] border border-[rgba(72,43,31,0.08)] bg-[rgba(255,255,255,0.72)] p-5">
                      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                        Secondary energy
                      </p>
                      <h2 className="mt-2 font-serif text-2xl">{secondary.name}</h2>
                      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                        You also show strong {secondary.shortLabel.toLowerCase()} tendencies, which means your ideal experience mixes
                        {` ${primary.vibe.toLowerCase()} `} with a touch of {secondary.vibe.toLowerCase()}.
                      </p>
                    </div>

                    <div className="rounded-[28px] border border-[rgba(72,43,31,0.08)] bg-[rgba(255,255,255,0.72)] p-5">
                      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                        Coffee pairing
                      </p>
                      <h2 className="mt-2 font-serif text-2xl">
                        {primary.coffeeNames.join(" + ")}
                      </h2>
                      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                        {primary.coffeeDescription}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-[rgba(72,43,31,0.08)] bg-[linear-gradient(135deg,rgba(240,138,72,0.16),rgba(125,201,192,0.18))] p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Why this matters for NovaBrew
                    </p>
                    <p className="mt-3 text-base leading-7 text-[var(--ink)]">
                      This is the “we get you” moment. The subscriber leaves with a clear identity,
                      a legible coffee recommendation, and a stronger reason to believe NovaBrew can
                      curate something personal rather than random.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="overflow-hidden rounded-[30px] border border-[rgba(72,43,31,0.08)] bg-white/80 shadow-[0_12px_30px_rgba(115,62,33,0.06)]">
                    <div className="relative aspect-[4/5] w-full">
                      <Image
                        src={primary.image}
                        alt={`${primary.name} coffee personality artwork`}
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                        Result image
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                        Built to make the result feel share-worthy and emotionally sticky, not just functional.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleRetake}
                    className="w-full rounded-full bg-[linear-gradient(135deg,var(--accent),#9f431f)] px-6 py-4 text-base font-semibold text-white shadow-[0_14px_28px_rgba(159,67,31,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_32px_rgba(159,67,31,0.35)]"
                  >
                    Retake quiz
                  </button>
                </div>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
