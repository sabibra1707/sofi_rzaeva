
import { useEffect, useState } from "react";

const STORAGE_KEY = "sofi_analytics_consent";

const clearAnalyticsData = () => {
  const isAnalyticsKey = (name) =>
    name.startsWith("_ym_") || name.startsWith("ymex");

  // Удаляем доступные сайту аналитические cookie.
  try {
    const domains = [
      "",
      window.location.hostname,
      ".sofirzaeva.ru",
      "sofirzaeva.ru",
    ];

    document.cookie.split(";").forEach((cookie) => {
      const name = cookie.split("=")[0].trim();

      if (!isAnalyticsKey(name)) return;

      domains.forEach((domain) => {
        document.cookie =
          `${name}=; Max-Age=0; Path=/` +
          (domain ? `; Domain=${domain}` : "");
      });
    });
  } catch {
    // Продолжаем очистку доступных хранилищ.
  }

  // Удаляем аналитические данные из хранилищ браузера.
  ["localStorage", "sessionStorage"].forEach((type) => {
    try {
      const storage = window[type];

      Object.keys(storage).forEach((key) => {
        if (isAnalyticsKey(key)) {
          storage.removeItem(key);
        }
      });
    } catch {
      // Хранилище может быть недоступно.
    }
  });
};

export function CookieConsent() {
  const [consent, setConsent] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      return saved === "accepted" || saved === "rejected"
        ? saved
        : null;
    } catch {
      return null;
    }
  });

  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const openSettings = () => setSettingsOpen(true);

    window.addEventListener(
      "open-analytics-settings",
      openSettings
    );

    return () => {
      window.removeEventListener(
        "open-analytics-settings",
        openSettings
      );
    };
  }, []);

  useEffect(() => {
    if (consent === "accepted") {
      window.startYandexMetrika?.();
    }

    if (consent === "rejected") {
      clearAnalyticsData();
    }
  }, [consent]);

  const saveChoice = (choice) => {
    const wasAccepted =
      consent === "accepted" ||
      window.yandexMetrikaStarted === true;

    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Если хранилище недоступно,
      // настройка может не сохраниться после перезагрузки.
    }

    if (choice === "rejected") {
      clearAnalyticsData();
    }

    setConsent(choice);
    setSettingsOpen(false);

    if (choice === "rejected" && wasAccepted) {
      window.location.reload();
    }
  };

  const showBanner = consent === null || settingsOpen;

  return (
    <>
      {showBanner && (
        <section
          role="dialog"
          aria-label="Настройки аналитики"
          className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-xl rounded-2xl border border-white/20 bg-[#14171C] p-5 text-white shadow-2xl sm:bottom-6 sm:p-6"
        >
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xl text-neon">
              ✦
            </span>

            <h2 className="text-lg font-semibold">
              Ваша конфиденциальность
            </h2>
          </div>

          <p className="mb-3 text-sm leading-relaxed text-gray-300">
            Мы используем Яндекс Метрику и Вебвизор,
            чтобы понимать, как посетители пользуются
            сайтом, и делать его удобнее.
            Аналитика включается только с вашего согласия.
            Вы можете отказаться от неё или изменить
            своё решение в любое время.
          </p>

          <p className="mb-5 text-xs leading-relaxed text-zinc-400">
            Подробнее о назначении файлов cookie и порядке
            обработки данных можно узнать в{" "}
            <a
              href="/cookies/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon hover:underline underline-offset-4"
            >
              Политике использования cookie
            </a>
            {" "}и{" "}
            <a
              href="/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon hover:underline underline-offset-4"
            >
              Политике обработки персональных данных
            </a>.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => saveChoice("accepted")}
              className="rounded-xl bg-neon px-5 py-3 text-sm font-bold text-ink transition hover:opacity-90"
            >
              Разрешить аналитику
            </button>

            <button
              type="button"
              onClick={() => saveChoice("rejected")}
              className="rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Отклонить
            </button>
          </div>
        </section>
      )}
    </>
  );
}
