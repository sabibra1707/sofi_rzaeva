import { Logo } from "./Logo";
import { TgButton } from "./TgButton";
import { Reveal } from "./Reveal";
import { MessageCircle, Phone, Send } from "lucide-react";
import { LINKS, NAV, CONTACTS, tgWithText, CTA_TEXT } from "../../data/content";

export const Footer = () => (
  <footer
    className="relative border-t border-white/10 pt-12 sm:pt-16 overflow-hidden pb-28 lg:pb-8"
    data-testid="site-footer"
  >
    <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">

      {/* Основной призыв */}
      <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="font-display uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">
            Готова <span className="text-neon">начать?</span>
          </p>

          <p className="mt-4 max-w-lg text-zinc-300 text-base sm:text-lg">
            Напиши мне, и мы обсудим твой путь к комфортной форме.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <TgButton
            testId="footer-telegram-cta"
            label="Хочу на сопровождение"
            href={tgWithText(CTA_TEXT)}
          />

          <a
            href={LINKS.max}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-max-cta"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-4 font-semibold hover:border-neon hover:text-neon transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            MAX
          </a>
        </div>
      </Reveal>

      {/* Единый информационный блок */}
      <div className="mt-10 sm:mt-12 border-t border-white/10 pt-8">

        <div className="mb-7">
          <Logo />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr_1.3fr] gap-x-8 gap-y-8">

          {/* Навигация */}
          <nav aria-label="Навигация в подвале">
            <h3 className="mb-4 text-sm font-semibold text-zinc-200">
              Навигация
            </h3>

            <ul className="space-y-2 text-sm text-zinc-400">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="hover:text-neon transition-colors"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Контакты */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-zinc-200">
              Контакты
            </h3>

            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  href={LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-telegram-link"
                  className="inline-flex items-center gap-2 hover:text-neon transition-colors"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  Telegram
                </a>
              </li>

              <li>
                <a
                  href={LINKS.max}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-max-link"
                  className="inline-flex items-center gap-2 hover:text-neon transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  MAX
                </a>
              </li>

              <li>
                <a
                  href={LINKS.phone}
                  data-testid="footer-phone-link"
                  className="inline-flex items-center gap-2 hover:text-neon transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {CONTACTS.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Правовая информация */}
          <div className="min-w-0">
            <h3 className="mb-4 text-sm font-semibold text-zinc-200">
              Правовая информация
            </h3>

            <ul className="space-y-3 text-sm text-zinc-400">

              
<li>
  <a href="/privacy/" className="hover:text-neon transition-colors">
    Политика обработки персональных данных
  </a>
</li>

<li>
  <a href="/consent/" className="hover:text-neon transition-colors">
    Согласие на обработку персональных данных
  </a>
</li>

<li>
  <a href="/offer/" className="hover:text-neon transition-colors">
    Общие условия оказания услуг
  </a>
</li>

<li>
  <a href="/cookies/" className="hover:text-neon transition-colors">
    Политика использования файлов cookie
  </a>
</li>


              <li>
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(
                      new Event("open-analytics-settings")
                    )
                  }
                  className="text-neon text-left hover:underline underline-offset-4 transition-colors"
                >
                  Настройки аналитики
                </button>
              </li>

            </ul>
          </div>

          {/* Реквизиты */}
          <div className="min-w-0">
            <h3 className="mb-4 text-sm font-semibold text-zinc-200">
              Реквизиты
            </h3>

            <div className="space-y-2 text-sm text-zinc-400">
              <p>Рзаева София Тофиковна</p>
              <p>Самозанятая (НПД)</p>
              <p>ИНН 501112457601</p>

              <a
                href="mailto:sofiarzaeva870@gmail.com"
                className="inline-block break-all hover:text-neon transition-colors"
              >
                sofiarzaeva870@gmail.com
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Нижняя строка */}
      <div className="mt-8 border-t border-white/10 pt-5 flex flex-col sm:flex-row justify-between gap-4 text-xs text-zinc-400">

        <p>
          © {new Date().getFullYear()} София Рзаева.
          Фитнес-наставник.
        </p>

        <p className="max-w-md sm:text-right leading-relaxed">
          Информация на сайте носит ознакомительный характер и
          не является гарантией результата. Перед началом тренировок
          проконсультируйтесь с врачом.
        </p>

      </div>

    </div>
  </footer>
);
