import { useCallback, useMemo, useState } from "react";

type Screen = { id: "home" | "detail" | "settings"; title: string };

const BackIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <polyline points="15 6 9 12 15 18" />
  </svg>
);

export default function App() {
  const [stack, setStack] = useState<Screen[]>([
    { id: "home", title: "Главная" },
  ]);

  const top = stack[stack.length - 1];

  const push = useCallback((screen: Screen) => {
    setStack((s) => [...s, screen]);
  }, []);

  const pop = useCallback(() => {
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  }, []);

  const canGoBack = stack.length > 1;

  const title = useMemo(() => top.title, [top.title]);

  return (
    <div className="plugin-root dev-preview--m">
      <header className="plugin-header">
        {canGoBack && (
          <fig-button
            className="plugin-header__back"
            variant="ghost"
            icon
            type="button"
            aria-label="Назад"
            onClick={pop}
          >
            <BackIcon />
          </fig-button>
        )}
        <span className="plugin-header__title">{title}</span>
      </header>

      <main className="plugin-body">
        {top.id === "home" && (
          <Home onOpenDetail={() => push({ id: "detail", title: "Детали" })} />
        )}
        {top.id === "detail" && (
          <Detail
            onOpenSettings={() =>
              push({ id: "settings", title: "Настройки" })
            }
          />
        )}
        {top.id === "settings" && <Settings />}
      </main>

      <footer className="plugin-footer">
        <fig-button variant="secondary" type="button">
          Отмена
        </fig-button>
        <fig-button variant="primary" type="button">
          Готово
        </fig-button>
      </footer>

      <div className="plugin-branding">
        <button
          type="button"
          className="plugin-branding__link"
          onClick={() => window.open("https://banka-ui.dev", "_blank")}
        >
          banka-ui.dev
        </button>
      </div>
    </div>
  );
}

function Home({ onOpenDetail }: { onOpenDetail: () => void }) {
  return (
    <section className="plugin-stack">
      <p className="plugin-section-title">Пример секции</p>
      <fig-field>
        <label>Пример поля</label>
        <fig-input-text placeholder="Введите текст…" />
      </fig-field>
      <div className="plugin-inset">
        <fig-button variant="primary" type="button" onClick={onOpenDetail}>
          Открыть детали
        </fig-button>
      </div>
    </section>
  );
}

function Detail({ onOpenSettings }: { onOpenSettings: () => void }) {
  return (
    <section className="plugin-stack">
      <fig-field>
        <label>Параметр</label>
        <fig-slider min="0" max="100" value="50" text="true" units="%" />
      </fig-field>
      <p
        className="plugin-inset"
        style={{
          margin: 0,
          color: "var(--figma-color-text-secondary)",
        }}
      >
        Второй уровень стека. Ниже — переход на третий.
      </p>
      <div className="plugin-inset">
        <fig-button variant="primary" type="button" onClick={onOpenSettings}>
          Настройки
        </fig-button>
      </div>
    </section>
  );
}

function Settings() {
  return (
    <section className="plugin-stack">
      <fig-field>
        <label>Доп. опция</label>
        <fig-switch>Включить превью</fig-switch>
      </fig-field>
      <p
        className="plugin-inset"
        style={{
          margin: 0,
          color: "var(--figma-color-text-secondary)",
        }}
      >
        Третий уровень: дважды «Назад» вернёт на главную через «Детали».
      </p>
    </section>
  );
}
