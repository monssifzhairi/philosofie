"use client";

import { useMemo, useState } from "react";
import type { QuizQuestion } from "@/lib/content/axes";
import { CheckIcon, CrossIcon, QuizIcon, RefreshIcon } from "./icons";

type Answers = Record<string, { choice: number; correct: boolean }>;

const KEYS = ["أ", "ب", "ج", "د"];

export default function Quiz({
  questions,
  title = "اختبر فهمك",
}: {
  questions: QuizQuestion[];
  title?: string;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [finished, setFinished] = useState(false);

  const safeQuestions = questions.length > 0 ? questions : [];
  const question = safeQuestions[index];
  const answer = question ? answers[question.id] : undefined;

  const score = useMemo(
    () => Object.values(answers).filter((entry) => entry.correct).length,
    [answers],
  );

  if (!question) {
    return null;
  }

  const choose = (choice: number) => {
    if (answers[question.id]) return;
    setAnswers((current) => ({
      ...current,
      [question.id]: { choice, correct: choice === question.correct },
    }));
  };

  const retry = () => {
    setAnswers((current) => {
      const next = { ...current };
      delete next[question.id];
      return next;
    });
  };

  const next = () => {
    if (index + 1 < safeQuestions.length) {
      setIndex(index + 1);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setAnswers({});
    setIndex(0);
    setFinished(false);
  };

  return (
    <section className="quiz" aria-label={title}>
      <div className="quiz__head">
        <h3 className="quiz__title">
          <QuizIcon />
          {title}
        </h3>
        <p className="quiz__counter" aria-live="polite">
          السؤال <b>{index + 1}</b> من {safeQuestions.length}
        </p>
      </div>

      <div className="quiz__body">
        {finished ? (
          <div className="quiz__done">
            <h4>انتهت أسئلة المحور</h4>
            <p className="quiz__score" aria-label={`أجبت صحيحًا على ${score} من ${safeQuestions.length}`}>
              {score} / {safeQuestions.length}
            </p>
            <p className="quiz__explain">
              هذه الأسئلة للتدريب على الحجج الفلسفية، لا لقياس الذكاء أو الشخصية.
              يمكنك إعادة المحاولة، وقراءة تفسير كل جواب مرة أخرى.
            </p>
            <div className="quiz__actions">
              <button type="button" className="btn btn--gold btn--sm" onClick={restart}>
                <RefreshIcon style={{ width: "0.95rem", height: "0.95rem" }} />
                <span>أعد المحاولة</span>
              </button>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => {
                  setIndex(0);
                  setFinished(false);
                }}
              >
                <span>راجع الأسئلة</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="quiz__question">{question.question}</p>

            <div className="quiz__options">
              {question.options.map((option, optionIndex) => {
                let state: "idle" | "correct" | "wrong" | "muted" = "idle";
                if (answer) {
                  if (optionIndex === question.correct) state = "correct";
                  else if (optionIndex === answer.choice) state = "wrong";
                  else state = "muted";
                }
                return (
                  <button
                    key={option}
                    type="button"
                    className="quiz__option"
                    data-state={state}
                    onClick={() => choose(optionIndex)}
                    disabled={Boolean(answer)}
                    aria-label={`الاختيار ${KEYS[optionIndex] ?? optionIndex + 1}: ${option}`}
                  >
                    <span className="quiz__key">{KEYS[optionIndex] ?? optionIndex + 1}</span>
                    <span>{option}</span>
                    {state === "correct" ? <CheckIcon className="quiz__icon" /> : null}
                    {state === "wrong" ? <CrossIcon className="quiz__icon" /> : null}
                  </button>
                );
              })}
            </div>

            {answer ? (
              <div className="quiz__feedback" aria-live="polite">
                <p className="quiz__verdict" data-correct={answer.correct}>
                  {answer.correct ? <CheckIcon style={{ width: "1rem", height: "1rem" }} /> : <CrossIcon style={{ width: "1rem", height: "1rem" }} />}
                  {answer.correct ? "إجابة صحيحة" : "ليست الإجابة الأدقّ — والفهم أهم من النتيجة"}
                </p>
                <p className="quiz__explain">{question.explanation}</p>
                <p className="quiz__philosopher">{question.reference}</p>
                <div className="quiz__actions">
                  {!answer.correct ? (
                    <button type="button" className="btn btn--sm" onClick={retry}>
                      <RefreshIcon style={{ width: "0.9rem", height: "0.9rem" }} />
                      <span>حاول مرة أخرى</span>
                    </button>
                  ) : null}
                  <button type="button" className="btn btn--gold btn--sm" onClick={next}>
                    <span>{index + 1 < safeQuestions.length ? "السؤال التالي" : "عرض النتيجة"}</span>
                  </button>
                </div>
              </div>
            ) : null}

            <div className="quiz__progress" aria-hidden="true">
              {safeQuestions.map((item, itemIndex) => (
                <span
                  key={item.id}
                  className="quiz__dot"
                  data-state={
                    itemIndex === index
                      ? "active"
                      : answers[item.id]
                        ? "done"
                        : "todo"
                  }
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
