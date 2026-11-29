"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PROBLEM_ROUNDS } from "@/lib/content/problem";
import { AXIS_LABELS } from "@/lib/content/axes";
import { PHILOSOPHERS } from "@/lib/content/philosophers";
import { ArrowLeft, RefreshIcon } from "./icons";

const PHILOSOPHER_NAMES: Record<string, string> = Object.fromEntries(
  PHILOSOPHERS.map((p) => [p.slug, p.name]),
);

export default function ProblemExperience() {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<Record<number, string>>({});
  const [summary, setSummary] = useState(false);

  const round = PROBLEM_ROUNDS[step];
  const chosenKey = selections[step];
  const choice = round?.choices.find((item) => item.key === chosenKey);

  const opened = useMemo(
    () =>
      PROBLEM_ROUNDS.map((item, index) => {
        const key = selections[index];
        const picked = item.choices.find((c) => c.key === key);
        return picked ? { round: item, choice: picked } : null;
      }).filter((entry): entry is { round: (typeof PROBLEM_ROUNDS)[number]; choice: (typeof PROBLEM_ROUNDS)[number]["choices"][number] } => entry !== null),
    [selections],
  );

  const axisTally = useMemo(() => {
    const tally: Record<string, number> = {};
    opened.forEach(({ choice: picked }) => {
      tally[picked.axis] = (tally[picked.axis] ?? 0) + 1;
    });
    return tally;
  }, [opened]);

  const reset = () => {
    setSelections({});
    setStep(0);
    setSummary(false);
  };

  if (!round) return null;

  const isLast = step === PROBLEM_ROUNDS.length - 1;

  return (
    <div className="experience">
      <aside className="experience__aside">
        <div className="experience__aside-bg" aria-hidden="true">
          <img
            src="/images/art/museum-hall.webp"
            alt=""
            width={1920}
            height={1080}
            loading="lazy"
          />
        </div>

        <div>
          <span className="eyebrow eyebrow--ar">غرفة السكينة</span>
          <div className="experience__rounds" style={{ marginTop: "1rem" }}>
            {PROBLEM_ROUNDS.map((item, index) => (
              <div
                key={item.id}
                className="experience__round"
                data-state={
                  summary || index < step
                    ? "done"
                    : index === step
                      ? "active"
                      : "todo"
                }
              >
                <b>{item.step.replace("الجولة ", "").padStart(2, "0")}</b>
                <span>{item.kicker}</span>
              </div>
            ))}
          </div>
        </div>

        <blockquote className="experience__quote">
          «الرغبة تتعلّق بما يغيب، بما هو فاقد.»
          <cite>أفلاطون، المأدبة 200هـ</cite>
        </blockquote>
      </aside>

      <div className="experience__main">
        {!summary ? (
          <>
            <p className="experience__step-label">
              <i aria-hidden="true" />
              {round.step} · {round.kicker}
            </p>

            <div className="experience__scene" key={`${round.id}-scene`}>
              <h3 className="experience__title">{round.title}</h3>
              {round.paragraphs.map((paragraph) => (
                <p className="experience__text" key={paragraph.slice(0, 24)}>
                  {paragraph}
                </p>
              ))}

              {!choice ? (
                <div className="experience__options" role="group" aria-label="اختر موقفًا">
                  {round.choices.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      className="experience__option"
                      onClick={() =>
                        setSelections((current) => ({ ...current, [step]: item.key }))
                      }
                    >
                      <span className="experience__option-key">{item.key}</span>
                      <span>{item.text}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="experience__reading" aria-live="polite">
                  <div className="experience__reading-head">
                    <h4>{choice.reading.title}</h4>
                    <span className="tag tag--gold">{AXIS_LABELS[choice.axis]}</span>
                  </div>
                  <p>{choice.reading.text}</p>
                  <div className="experience__chips">
                    {choice.reading.philosophers.map((slug) => (
                      <Link
                        key={slug}
                        href={`/philosophers/${slug}`}
                        className="tag"
                      >
                        {PHILOSOPHER_NAMES[slug] ?? slug}
                      </Link>
                    ))}
                  </div>
                  <div className="experience__counter">
                    <b>سؤال يقلب الاتجاه</b>
                    <span>{choice.reading.counter}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="experience__actions">
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => setSelections((current) => ({ ...current, [step]: "" }))}
                disabled={!choice}
              >
                <RefreshIcon style={{ width: "0.9rem", height: "0.9rem" }} />
                <span>أعد التفكير</span>
              </button>
              <button
                type="button"
                className="btn btn--gold btn--sm"
                onClick={() => {
                  if (isLast) setSummary(true);
                  else setStep(step + 1);
                }}
                disabled={!choice}
              >
                <span>{isLast ? "اجمع الخيوط" : "المتابعة"}</span>
                <ArrowLeft className="btn__arrow" />
              </button>
              <div className="experience__progress" aria-hidden="true">
                {PROBLEM_ROUNDS.map((item, index) => (
                  <i key={item.id} data-on={index <= step} />
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="experience__summary">
            <span className="eyebrow eyebrow--ar">نهاية الجولات · بداية الأسئلة</span>
            <h3 className="experience__title">
              لا نتيجة، بل خريطة لما فتحته اختياراتك
            </h3>
            <p className="experience__text">
              تجربة «غرفة السكينة» لا تصنّفك، ولا تعطي حكمًا على شخصيتك. كل ما
              فعلته هو أنك جعلت بعض الأسئلة أقرب إليك من غيرها. اقرأ الآن المسار
              الذي رسمته، ثم اسأل: هل ما زلت عند رأيك الأول؟
            </p>

            <div className="experience__path">
              {opened.map(({ round: item, choice: picked }) => (
                <div className="experience__path-row" key={item.id}>
                  <b>{item.kicker}</b>
                  <span>{picked.text}</span>
                </div>
              ))}
            </div>

            <div>
              <p className="experience__step-label" style={{ marginBottom: "0.6rem" }}>
                <i aria-hidden="true" />
                الأسئلة التي فتحتها
              </p>
              <div className="experience__axes">
                {Object.entries(axisTally).map(([axis, count]) => (
                  <span className="tag" key={axis}>
                    {AXIS_LABELS[axis as keyof typeof AXIS_LABELS]} · {count}
                  </span>
                ))}
              </div>
            </div>

            <div className="experience__counter">
              <b>لكل اختيار ثمن</b>
              <span>
                {opened
                  .map(({ choice: picked }) => picked.reading.counter)
                  .join(" ")}
              </span>
            </div>

            <p className="experience__disclaimer">
              هذه تجربة تعليمية، وليست اختبارًا نفسيًّا أو قياسًا للشخصية. لا
              توجد إجابات «صحيحة» هنا؛ توجد حجج، ولكل حجة ثمن فلسفي. المواقف
              المذكورة مستندة إلى نصوص الفلاسفة، أما الشعار والمركز فخياليان.
            </p>

            <div className="experience__actions">
              <button type="button" className="btn btn--sm" onClick={reset}>
                <RefreshIcon style={{ width: "0.9rem", height: "0.9rem" }} />
                <span>أعد التجربة من البداية</span>
              </button>
              <Link href="/axis/need" className="btn btn--gold btn--sm">
                <span>انتقل إلى المحور الأول</span>
                <ArrowLeft className="btn__arrow" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
