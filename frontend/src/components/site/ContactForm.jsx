
import { useState } from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { GOALS, tgWithText } from "../../data/content";

const Field = ({ id, label, children }) => (
  <div className="field">
    <label
      htmlFor={id}
      className="block font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400 mb-2"
    >
      {label}
    </label>
    {children}
  </div>
);

const inputCls =
  "w-full bg-transparent border-b border-white/20 py-3 text-base text-white placeholder:text-zinc-500 focus:outline-none focus:border-neon transition-colors ym-disable-keys";

export const ContactForm = () => {
  const [f, setF] = useState({
    name: "",
    age: "",
    goal: GOALS[0],
    message: "",
  });

  const [consent, setConsent] = useState(false);

  const set = (k) => (e) =>
    setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();

    if (!f.name.trim()) {
      toast.error("Пожалуйста, укажи имя");
      return;
    }

    if (
      f.age.trim() &&
      (!/^\d+$/.test(f.age.trim()) ||
        Number(f.age) < 18 ||
        Number(f.age) > 120)
    ) {
      toast.error("Укажи корректный возраст от 18 лет");
      return;
    }

    if (!consent) {
      toast.error(
        "Подтверди согласие на обработку персональных данных"
      );
      return;
    }

    const text = [
      `Здравствуйте, София! Меня зовут ${f.name.trim()}.`,
      f.age.trim() && `Возраст: ${f.age.trim()}.`,
      `Цель: ${f.goal}.`,
      f.message.trim(),
      "",
      "Подтверждаю, что мне исполнилось 18 лет.",
      "Даю согласие на обработку персональных данных для рассмотрения моей заявки.",
      "Согласие: https://www.sofirzaeva.ru/consent/",
      "Редакция документа: 30.11.2026.",
    ]
      .filter(Boolean)
      .join("\n");

    navigator.clipboard?.writeText(text).catch(() => {});

    window.open(
      tgWithText(text),
      "_blank",
      "noopener,noreferrer"
    );

    toast.success("Открываем Telegram", {
      description:
        "Проверь текст заявки и отправь сообщение Софии.",
    });
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      data-testid="inquiry-form"
      className="rounded-[28px] border border-white/10 bg-surface p-6 sm:p-10 lg:p-12 space-y-8 ym-disable-submit ym-hide-content"
      aria-label="Форма заявки"
    >

      <div className="grid sm:grid-cols-2 gap-8">

        <Field id="name" label="Имя *">
          <input
            id="name"
            required
            autoComplete="given-name"
            value={f.name}
            onChange={set("name")}
            placeholder="Как к тебе обращаться"
            className={inputCls}
            data-testid="form-name-input"
          />
        </Field>

        <Field id="age" label="Возраст">
          <input
            id="age"
            inputMode="numeric"
            value={f.age}
            onChange={set("age")}
            placeholder="Необязательно"
            className={inputCls}
            data-testid="form-age-input"
          />
        </Field>

      </div>

      <fieldset>

        <legend className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400 mb-4">
          Главная цель
        </legend>

        <div className="flex flex-wrap gap-2">

          {GOALS.map((g, i) => (
            <label
              key={g}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neon ${
                f.goal === g
                  ? "bg-neon text-ink border-neon"
                  : "border-white/20 text-zinc-300 hover:border-white/50"
              }`}
              data-testid={`form-goal-${i}`}
            >
              <input
                type="radio"
                name="goal"
                value={g}
                checked={f.goal === g}
                onChange={set("goal")}
                className="sr-only ym-disable-keys"
              />
              {g}
            </label>
          ))}

        </div>

      </fieldset>

      <Field id="message" label="Сообщение">

        <textarea
          id="message"
          rows={4}
          value={f.message}
          onChange={set("message")}
          placeholder="Расскажи немного о себе и своей цели"
          className={`${inputCls} resize-none`}
          data-testid="form-message-input"
          aria-describedby="message-notice"
        />

        <p
          id="message-notice"
          className="mt-2 text-xs text-zinc-500 leading-relaxed"
        >
          Не указывай здесь сведения о здоровье,
          заболеваниях, травмах и противопоказаниях.
        </p>

      </Field>

      {/* Согласие на обработку персональных данных */}

      <div className="space-y-3">

        <div className="flex items-start gap-3">

          <input
            id="personal-data-consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-neon ym-disable-keys"
            data-testid="personal-data-consent"
            aria-labelledby="consent-label"
          />

          <div
            id="consent-label"
            className="text-sm text-zinc-300 leading-relaxed"
          >
            <label
              htmlFor="personal-data-consent"
              className="cursor-pointer"
            >
              Я даю{" "}
            </label>

            <a
              href="/consent/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon hover:underline underline-offset-4"
            >
              согласие на обработку персональных данных
            </a>{" "}

            для рассмотрения моей заявки.
          </div>

        </div>

        <p className="pl-7 text-xs text-zinc-400 leading-relaxed">
          С порядком обработки данных можно ознакомиться в{" "}
          <a
            href="/privacy/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon hover:underline underline-offset-4"
          >
            Политике обработки персональных данных
          </a>.
        </p>

        <p className="pl-7 text-xs text-zinc-500">
          Сопровождение предназначено для лиц от 18 лет.
          Отправляя заявку, ты подтверждаешь совершеннолетие.
        </p>

      </div>

      {/* Отправка заявки */}

      <div className="flex flex-col sm:flex-row sm:items-center gap-5 justify-between pt-2">

        <p className="text-xs text-zinc-400 max-w-xs leading-relaxed">
          Форма подготавливает сообщение и передаёт его
          в Telegram. Для завершения отправки заявки
          отправь сообщение в чате.
        </p>

        <button
          type="submit"
          disabled={!consent}
          data-testid="form-submit-button"
          className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-neon text-ink font-semibold px-7 py-4 overflow-hidden transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(0,255,157,0.45)] disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
        >

          <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 group-disabled:translate-y-full transition-transform duration-500" />

          <span className="relative flex items-center gap-2">
            <Send className="h-4 w-4" />
            Отправить в Telegram
          </span>

        </button>

      </div>

    </form>
  );
};
