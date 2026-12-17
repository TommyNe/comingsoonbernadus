import { useParallax } from './useParallax.js'
import PineRidge from './components/PineRidge.jsx'
import OakLeaf from './components/OakLeaf.jsx'
import { CalendarIcon, NewsIcon, CameraIcon, CrownIcon, TargetIcon, PeopleIcon, ArrowDown } from './components/Icons.jsx'

const FEATURES = [
  { icon: <CalendarIcon />, title: 'Termine & Feste', text: 'Schützenfest, Winterfest, Osterfeuer – alle Termine des Jahres auf einen Blick.' },
  { icon: <NewsIcon />, title: 'Neuigkeiten', text: 'Aktuelles aus dem Vereinsleben, Berichte und Ankündigungen.' },
  { icon: <CrownIcon />, title: 'Königshaus', text: 'Unsere Majestäten, Kinderkönige und die Chronik der Königspaare.' },
  { icon: <TargetIcon />, title: 'Schießsport', text: 'Plakettenschießen, Pokalschießen und Ergebnisse.' },
  { icon: <CameraIcon />, title: 'Bildergalerie', text: 'Erinnerungen an unsere Feste – in neuer Qualität.' },
  { icon: <PeopleIcon />, title: 'Verein & Mitgliedschaft', text: 'Vorstand, Geschichte seit 1905 und wie ihr Mitglied werdet.' },
]

const MOTTO = ['Glaube', 'Sitte', 'Treue', 'Heimat']

function Hero() {
  return (
    <header className="hero" data-parallax>
      <div className="layer sky" style={{ '--speed': 0.6, '--depth': 0 }} />
      <div className="layer sun" style={{ '--speed': 0.5, '--depth': 0.3 }} />
      <PineRidge className="layer ridge ridge-far" seed={7} ground={230} minH={60} maxH={130} density={34} color="#c9cdb6" style={{ '--speed': 0.42, '--depth': 0.5 }} />
      <div className="layer mist" style={{ '--speed': 0.35, '--depth': 0.6 }} />
      <PineRidge className="layer ridge ridge-mid" seed={3} ground={280} minH={90} maxH={170} density={26} color="#5d7a5f" style={{ '--speed': 0.25, '--depth': 1 }} />
      <PineRidge className="layer ridge ridge-near" seed={11} ground={340} minH={130} maxH={250} density={18} color="#173524" style={{ '--speed': 0.1, '--depth': 1.6 }} />

      <div className="hero-content layer" style={{ '--speed': 0.3, '--depth': -0.4 }}>
        <img className="crest" src="/logo.png" alt="Wappen des Schützenvereins St. Bernadus Tinnen, gegründet 1905" width="234" height="300" />
        <h1 className="club">
          <span className="club-name">Schützenverein</span>
          <span className="club-sub">St. Bernadus Tinnen e.V.</span>
        </h1>
        <div className="divider" aria-hidden="true">
          <span /> <OakLeaf className="divider-leaf" color="var(--gold)" vein="transparent" /> <span />
        </div>
        <p className="motto">
          {MOTTO.map((w, i) => (
            <span key={w}>{i > 0 && <i aria-hidden="true"> – </i>}{w}</span>
          ))}
        </p>
        <p className="headline">Demnächst</p>
        <p className="brush">neu online</p>
      </div>

      <OakLeaf className="layer leaf leaf-1" color="#24492f" style={{ '--speed': -0.35, '--depth': 2.6 }} />
      <OakLeaf className="layer leaf leaf-2" color="#2f5a3a" style={{ '--speed': -0.5, '--depth': 3.2 }} />
      <OakLeaf className="layer leaf leaf-3" color="#1b3a26" style={{ '--speed': -0.25, '--depth': 2.2 }} />

      <a className="scroll-hint" href="#info" aria-label="Weiter nach unten">
        <ArrowDown />
      </a>
    </header>
  )
}

function Info() {
  return (
    <section className="info" id="info">
      <svg className="swoosh" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,120 L0,70 C360,10 900,10 1440,60 L1440,120 Z" fill="var(--green-800)" />
        <path d="M0,70 C360,10 900,10 1440,60" fill="none" stroke="var(--gold)" strokeWidth="3" />
      </svg>
      <div className="info-inner">
        <p className="eyebrow">Relaunch</p>
        <h2>Unsere Vereinsseite bekommt ein neues Zuhause</h2>
        <p className="lead">
          Wir arbeiten mit Hochdruck an der neuen Website des Schützenvereins St. Bernadus Tinnen.
          Frischer, übersichtlicher und auch auf dem Smartphone gut zu lesen. Schon bald findet ihr hier alles rund um unseren Verein.
        </p>
        <div className="status" role="status">
          <span className="status-label">Website im Aufbau</span>
          <span className="status-bar"><span /></span>
        </div>

        <h3 className="list-title">Was euch erwartet</h3>
        <ul className="features">
          {FEATURES.map((f) => (
            <li key={f.title}>
              <span className="badge">{f.icon}</span>
              <span className="feature-text">
                <strong>{f.title}</strong>
                <span>{f.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Tradition() {
  return (
    <section className="tradition" data-parallax>
      <span className="year layer" style={{ '--speed': 0.35, '--depth': 0.6 }} aria-hidden="true">1905</span>
      <OakLeaf className="layer t-leaf t-leaf-1" color="var(--gold)" vein="transparent" style={{ '--speed': -0.3, '--depth': 1.2 }} />
      <OakLeaf className="layer t-leaf t-leaf-2" color="#5d7a5f" vein="transparent" style={{ '--speed': 0.45, '--depth': 1.8 }} />
      <OakLeaf className="layer t-leaf t-leaf-3" color="var(--gold)" vein="transparent" style={{ '--speed': -0.5, '--depth': 2.4 }} />
      <div className="tradition-inner layer" style={{ '--speed': -0.08, '--depth': 0 }}>
        <p className="brush small">Tradition seit 1905</p>
        <blockquote>
          Über hundert Jahre Gemeinschaft, Brauchtum und Heimat in Tinnen –
          jetzt auch mit neuem Auftritt im Netz.
        </blockquote>
        <p className="hint">
          Bis es so weit ist, findet ihr Termine aus dem Dorf auch auf{' '}
          <a href="https://tinnen.digital" target="_blank" rel="noopener noreferrer">tinnen.digital</a>.
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <img src="/logo.png" alt="" width="47" height="60" />
      <p>
        © {new Date().getFullYear()} Schützenverein St. Bernadus Tinnen e.V.
      </p>
      <nav aria-label="Rechtliches">
        <a href="/impressum">Impressum</a>
        <a href="/datenschutz">Datenschutz</a>
      </nav>
    </footer>
  )
}

export default function App() {
  useParallax()
  return (
    <>
      <Hero />
      <main>
        <Info />
        <Tradition />
      </main>
      <Footer />
    </>
  )
}
