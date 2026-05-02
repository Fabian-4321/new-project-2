import { ArrowRight, CheckCircle2, Code2, Eye, Layers3, Rocket } from 'lucide-react';

const roadmapItems = [
  'Grundgerust steht',
  'Live-Entwicklung im Browser',
  'Bereit fur deine Tool-Idee',
];

const focusCards = [
  {
    icon: Layers3,
    title: 'Struktur',
    text: 'Ein sauberer Startpunkt fur Komponenten, Styles und spaetere Funktionen.',
  },
  {
    icon: Eye,
    title: 'Direkt sichtbar',
    text: 'Aenderungen werden lokal neu geladen, sobald wir am Code arbeiten.',
  },
  {
    icon: Code2,
    title: 'Erweiterbar',
    text: 'Wir koennen daraus Dashboard, Editor, Rechner, Automatisierung oder etwas Eigenes bauen.',
  },
];

export function App() {
  return (
    <main className="app-shell">
      <section className="hero-section" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">Projektstarter</p>
          <h1 id="page-title">Dein Tool nimmt hier Form an.</h1>
          <p className="intro">
            Sag mir als Naechstes, was das Tool koennen soll. Ich baue es Schritt fuer Schritt aus,
            und du kannst jede Aenderung direkt auf der Website pruefen.
          </p>
          <div className="hero-actions" aria-label="Projektstatus">
            <span className="status-pill">
              <Rocket size={18} aria-hidden="true" />
              Bereit
            </span>
            <span className="next-step">
              Naechster Schritt
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="workspace-panel" aria-label="Projektfortschritt">
          <div className="panel-header">
            <span>Setup</span>
            <strong>Startklar</strong>
          </div>
          <div className="progress-track" aria-hidden="true">
            <span />
          </div>
          <ul className="roadmap-list">
            {roadmapItems.map((item) => (
              <li key={item}>
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="focus-grid" aria-label="Arbeitsbereiche">
        {focusCards.map(({ icon: Icon, title, text }) => (
          <article className="focus-card" key={title}>
            <Icon size={24} aria-hidden="true" />
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
