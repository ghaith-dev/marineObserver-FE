

import {
  IonApp,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonPage,
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonLabel,
  IonCard,
  IonCardContent,
  IonItem,
  IonAvatar,
  IonText,
  IonGrid,
  IonRow,
  IonCol,
  IonBadge,
  IonChip,
} from "@ionic/react";
import {
  addCircle,
  eye,
  timeOutline,
  personCircle,
  apps,
  checkmarkCircle,
  calendarOutline,
  chevronForward,
  
  water,
} from "ionicons/icons";

// ─── Data ────────────────────────────────────────────────────────────────────

const SURVEYS = [
  {
    id: 1,
    title: "Whale Shark",
    subtitle: "Ningaloo Reef",
    date: "Oct 24, 2023",
    location: "Western Australia",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSfnooeobIwzewwnRbSyjUSKOTxfrCpq5OFFDU_NNqKNigXn2IRDJELy7Njm9DRkIJhymXhf9UXZGFl7h9VnsY2LuIMAiG8R9ho8VVqK4pesIUvGRZIqwVw-zEs_BPJZ2MebFDuisXRkvfrZ9z5V3j0c6hlv-TVKUTK2ygMRbfNlAgoGVGBICWKYWaYVI0EqhNcOhRwSfITgd9sHNxn9yxlLxb-eGhgrYVwX-45-IBqRbD6spgazAwMypQGTC7x23F-f4naexY",
  },
  {
    id: 2,
    title: "Blacktip Reef Shark",
    subtitle: "Palau",
    date: "Oct 21, 2023",
    location: "Micronesia",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7PIkG9cP0FQlZJGI9eJjvvET2Jmihmv8euJ21oDpZ6t1WGwa-V0lvKp5f8XzcZufFfWveCkiIchDULrCWKhiBFsLznNZe6aL_ElClxA5HzwkBKCE8kxOYJBphfHpzNagL5s1ejl7OCOiwWBpLISl-ytcsvTHRiuMF2K7ZnQHOhlJjiw6FxYP8h1HDkKiEiiIRNWeO2T2rLd6CxjTxZnHVbiTgLppXCJP1u2G0pmUJLa58sGeZ7V9BpYzGC6xqVzS-_yMz7d5C",
  },
  {
    id: 3,
    title: "Manta Ray",
    subtitle: "Kona Coast",
    date: "Oct 18, 2023",
    location: "Hawaii, USA",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmsVZNSAiAfUn3IIcEr5g4O4oR92jGh_L2T4yIoFDUMnpgsG2eccNMmEJcEGFjOh1hlZ1xsLuM6zVJWEnk-qQCgycn0ZlBg0gTbwa5uzOEKg9SEZso_HH_GOWfayjUiiKyEPXnA78vK6fiomxtXPKR0jtQBpia9i3GOhzaUipjHYnE8R_cJ2dBP5_7YGT_QjYE1qVJczfhCtgkLJIvA4TXC6RtC5nY2G-UfsOR2AFne4EtS1c-gFu2rp-kSLIDRAt93UzNMp-m",
  },
];

const STATS = [
  { label: "Sharks Identified", value: 45, icon: eye, color: "var(--ion-color-primary)" },
  { label: "Rays Identified", value: 22, icon: water, color: "var(--ion-color-secondary)" },
  { label: "Hours at Sea", value: 120, icon: water, color: "var(--ion-color-tertiary)" },
];

// ─── Styles (injected via <style> tag) ───────────────────────────────────────

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Public+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');

  :root {
    --ion-font-family: 'Public Sans', sans-serif;

    --ion-color-primary: #003544;
    --ion-color-primary-rgb: 0,53,68;
    --ion-color-primary-contrast: #ffffff;
    --ion-color-primary-contrast-rgb: 255,255,255;
    --ion-color-primary-shade: #002f3c;
    --ion-color-primary-tint: #1a4957;

    --ion-color-secondary: #006b5f;
    --ion-color-secondary-rgb: 0,107,95;
    --ion-color-secondary-contrast: #ffffff;
    --ion-color-secondary-contrast-rgb: 255,255,255;
    --ion-color-secondary-shade: #005e53;
    --ion-color-secondary-tint: #1a7a6f;

    --ion-color-tertiary: #1d4d52;
    --ion-color-tertiary-rgb: 29,77,82;
    --ion-color-tertiary-contrast: #ffffff;
    --ion-color-tertiary-contrast-rgb: 255,255,255;
    --ion-color-tertiary-shade: #1a4448;
    --ion-color-tertiary-tint: #345f63;

    --ion-color-success: #006b5f;
    --ion-color-warning: #b45309;
    --ion-color-danger: #ba1a1a;

    --ion-background-color: #f8fafb;
    --ion-text-color: #191c1d;
    --ion-toolbar-background: #f8fafb;
    --ion-toolbar-color: #191c1d;
    --ion-tab-bar-background: rgba(248,250,251,0.85);
    --ion-tab-bar-color: #40484c;
    --ion-tab-bar-color-selected: #003544;

    --ion-item-background: transparent;
    --ion-card-background: #f2f4f5;
  }

  ion-app { font-family: 'Public Sans', sans-serif; }

  /* Header */
  .mo-toolbar {
    --background: #f8fafb;
    --border-color: #f2f4f5;
    --padding-start: 16px;
    --padding-end: 16px;
  }
  .mo-toolbar ion-title {
    font-family: 'Manrope', sans-serif;
    font-weight: 800;
    font-size: 1.1rem;
    letter-spacing: -0.02em;
    color: #003544;
    padding: 0;
    text-align: left;
  }
  .mo-logo-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .mo-logo-icon {
    color: #003544;
    font-size: 22px;
  }

  /* Tab bar */
  ion-tab-bar {
    --background: rgba(248,250,251,0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-top: 1px solid rgba(192,200,204,0.25);
    box-shadow: 0 -8px 28px rgba(0,31,41,0.06);
    padding-bottom: env(safe-area-inset-bottom);
    height: 64px;
  }
  ion-tab-button {
    --color: #40484c;
    --color-selected: #003544;
    font-family: 'Public Sans', sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  ion-tab-button.tab-selected {
    background: #76f4e0;
    border-radius: 16px;
    margin: 6px 4px;
    height: calc(100% - 12px);
  }

  /* Hero card */
  .hero-card {
    --background: #004d61;
    border-radius: 16px;
    margin: 16px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 12px 40px rgba(0,53,68,0.3);
  }
  .hero-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.2;
    mix-blend-mode: overlay;
  }
  .hero-content {
    position: relative;
    z-index: 1;
    padding: 28px 24px;
    color: #fff;
  }
  .hero-title {
    font-family: 'Manrope', sans-serif;
    font-weight: 800;
    font-size: 1.55rem;
    line-height: 1.2;
    letter-spacing: -0.02em;
    margin: 0 0 10px 0;
    color: #fff;
  }
  .hero-title-accent { color: #79f7e3; }
  .hero-subtitle {
    font-size: 0.95rem;
    color: rgba(255,255,255,0.75);
    margin: 0 0 22px 0;
    max-width: 280px;
    line-height: 1.5;
  }
  .hero-cta {
    --background: #76f4e0;
    --color: #00201c;
    --border-radius: 14px;
    --padding-start: 24px;
    --padding-end: 24px;
    --padding-top: 14px;
    --padding-bottom: 14px;
    font-family: 'Public Sans', sans-serif;
    font-weight: 700;
    font-size: 0.9rem;
    letter-spacing: 0.01em;
    box-shadow: 0 4px 16px rgba(0,0,0,0.2);
  }
  .hero-coords {
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1px solid rgba(255,255,255,0.15);
    display: flex;
    gap: 32px;
  }
  .coord-label {
    font-size: 9px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: rgba(255,255,255,0.5);
    margin-bottom: 4px;
  }
  .coord-value {
    font-family: 'Manrope', sans-serif;
    font-weight: 700;
    font-size: 1rem;
    color: #fff;
    line-height: 1.3;
  }

  /* Section header */
  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 16px 4px;
  }
  .section-title {
    font-family: 'Manrope', sans-serif;
    font-weight: 700;
    font-size: 1.05rem;
    color: #191c1d;
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
  }
  .section-title ion-icon { color: #006b5f; font-size: 20px; }
  .section-link {
    font-size: 0.82rem;
    font-weight: 600;
    --color: #006b5f;
    --padding-start: 0;
    --padding-end: 0;
  }

  /* Survey items */
  .survey-item {
    --background: #f2f4f5;
    --border-radius: 14px;
    --padding-start: 14px;
    --padding-end: 14px;
    --padding-top: 10px;
    --padding-bottom: 10px;
    --inner-padding-end: 0;
    margin: 0 16px 10px;
    border-radius: 14px;
    border-left: 3px solid transparent;
    transition: border-color 0.2s, background 0.2s;
    overflow: visible;
  }
  .survey-item:hover { --background: #eceeef; border-left-color: #006b5f; }
  .survey-avatar {
    width: 60px;
    height: 60px;
    border-radius: 10px;
    overflow: hidden;
    flex-shrink: 0;
    margin-right: 14px;
  }
  .survey-avatar img { width: 100%; height: 100%; object-fit: cover; }
  .survey-name {
    font-family: 'Manrope', sans-serif;
    font-weight: 700;
    font-size: 0.95rem;
    color: #191c1d;
    margin: 0 0 3px 0;
  }
  .survey-meta {
    font-size: 0.78rem;
    color: #40484c;
    display: flex;
    align-items: center;
    gap: 4px;
    margin: 0;
  }
  .survey-meta ion-icon { font-size: 13px; }
  .survey-chevron { color: #40484c; font-size: 18px; margin-left: auto; flex-shrink: 0; }

  /* Impact cards */
  .impact-card {
    --background: #f2f4f5;
    border-radius: 14px;
    margin: 0 16px 10px;
    box-shadow: none;
    border: 1px solid rgba(192,200,204,0.15);
  }
  .impact-card ion-card-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
  }
  .impact-label {
    font-size: 9px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #40484c;
    margin: 0 0 4px 0;
  }
  .impact-value {
    font-family: 'Manrope', sans-serif;
    font-weight: 800;
    font-size: 1.8rem;
    color: #003544;
    margin: 0;
  }
  .impact-icon { font-size: 32px; opacity: 0.35; }

  /* Level chip */
  .level-chip {
    --background: transparent;
    --color: #006b5f;
    border: 1.5px solid rgba(0,107,95,0.3);
    font-family: 'Public Sans', sans-serif;
    font-size: 0.8rem;
    font-weight: 600;
    margin: 4px 16px 8px;
  }
  .level-chip ion-icon { color: #006b5f; }

  /* Content padding */
  ion-content { --padding-bottom: 80px; }

  /* Scrollable content */
  .mo-scroll { padding-bottom: 16px; }
`;

// ─── Sub-components ──────────────────────────────────────────────────────────

function AppHeader() {
  return (
    <IonHeader translucent>
      <IonToolbar className="mo-toolbar">
        <IonTitle>
          <div className="mo-logo-wrap">
            <IonIcon icon={apps} className="mo-logo-icon" />
            Marine Observer
          </div>
        </IonTitle>
        <IonButtons slot="end">
          <IonButton fill="clear">
            <IonIcon slot="icon-only" icon={personCircle} style={{ fontSize: 26, color: "#40484c" }} />
          </IonButton>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
}

function HeroSection() {
  return (
    <IonCard className="hero-card">
      <img
        className="hero-bg"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-0ismXwzgidgHVQyA3PHlW96lcYw-lKG1JAVdWmf_LOnA-ZMl-VhgT7HA914L1rzpvI4xd_BkozkXB-kb3UsJlN46CSMAZjAh62cYNrDFs1c2QsfIqnFCkK-8708v50RZ7rq9y5nqrvjBkEXLC9orMir_P8F3RcgJ6wjcY9Iwq6lDWOYKxzDmzhWdjNLqNitnusKR6RYwHGl8OsgkreHNFxaQ7j_LtootS5UG7AVX5mc91DFJt87guc6HROaFfh9SpLBhzZuV"
        alt=""
        aria-hidden="true"
      />
      <div className="hero-content">
        <p className="hero-title">
          Hello, Researcher!{" "}
          <span className="hero-title-accent">You've logged 12 surveys</span> this month.
        </p>
        <p className="hero-subtitle">
          Your field data contributes to global biodiversity tracking in protected marine areas.
        </p>
        <IonButton className="hero-cta" fill="solid">
          <IonIcon slot="start" icon={addCircle} />
          Start New Survey
        </IonButton>
        <div className="hero-coords">
          <div>
            <p className="coord-label">Current Station</p>
            <p className="coord-value">N 21° 55.42′</p>
            <p className="coord-value">W 159° 31.25′</p>
          </div>
          <div>
            <p className="coord-label">Water Temp</p>
            <p className="coord-value">24.5°C</p>
          </div>
        </div>
      </div>
    </IonCard>
  );
}

function SurveyItem({ survey }) {
  return (
    <IonItem className="survey-item" lines="none" detail={false} button>
      <div className="survey-avatar" slot="start">
        <img src={survey.img} alt={survey.title} />
      </div>
      <div style={{ flex: 1 }}>
        <p className="survey-name">{survey.title}</p>
        <p className="survey-meta">
          <IonIcon icon={calendarOutline} />
          {survey.date} · {survey.location}
        </p>
      </div>
      <IonIcon icon={chevronForward} className="survey-chevron" slot="end" />
    </IonItem>
  );
}

function RecentActivity() {
  return (
    <>
      <div className="section-header">
        <h3 className="section-title">
          <IonIcon icon={timeOutline} />
          Recent Activity
        </h3>
        <IonButton className="section-link" fill="clear" size="small">
          View Logbook
        </IonButton>
      </div>
      {SURVEYS.map((s) => (
        <SurveyItem key={s.id} survey={s} />
      ))}
    </>
  );
}

function StatCard({ label, value, icon, color }) {
  return (
    <IonCard className="impact-card">
      <IonCardContent>
        <div>
          <p className="impact-label">{label}</p>
          <p className="impact-value">{value}</p>
        </div>
        <IonIcon icon={icon} className="impact-icon" style={{ color }} />
      </IonCardContent>
    </IonCard>
  );
}

function ConservationImpact() {
  return (
    <>
      <div className="section-header" style={{ marginTop: 8 }}>
        <h3 className="section-title">Conservation Impact</h3>
      </div>
      {STATS.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
      <IonChip className="level-chip">
        <IonIcon icon={checkmarkCircle} />
        <IonLabel>Research Level: Lead Observer</IonLabel>
      </IonChip>
    </>
  );
}

function DashboardPage() {
  return (
    <IonPage>
      <AppHeader />
      <IonContent fullscreen>
        <div className="mo-scroll">
          <HeroSection />
          <RecentActivity />
          <ConservationImpact />
        </div>
      </IonContent>
    </IonPage>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────

export default function MarineObserverApp() {

  

  return (
    <IonApp>
      <style>{STYLES}</style>
      <DashboardPage />
      
    </IonApp>
  );
}
