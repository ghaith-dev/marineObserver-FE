/**
 * Marine Observer – Login Page (Ionic React)
 * Pixel-matched to design screenshot.
 */

import { useState } from "react";
import {
  IonApp,
  IonPage,
  IonContent,
  IonInput,
  IonButton,
  IonIcon,
  IonLabel,
  IonInputPasswordToggle,
} from "@ionic/react";
import {
  waterOutline,
  arrowForward,
  fingerPrint,
  atOutline,
  lockClosedOutline,
} from "ionicons/icons";
import { useIonRouter } from "@ionic/react";


// ─── Styles ───────────────────────────────────────────────────────────────────

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700;800&family=Public+Sans:wght@400;500;600&display=swap');

  :root {
    --ion-font-family: 'Public Sans', sans-serif;
    --ion-background-color: #0a2a35;
    --ion-text-color: #ffffff;
  }

  ion-app { font-family: 'Public Sans', sans-serif; }

  /* ── Page & Content ── */
  .login-page {
    --background: #0b2d38;
  }
  .login-content {
    --background: #0b2d38;
    --padding-start: 0;
    --padding-end: 0;
    --padding-top: 0;
    --padding-bottom: 0;
  }

  /* ── Full-height flex canvas ── */
  .login-canvas {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    padding: 56px 28px 28px;
    box-sizing: border-box;
  }

  /* ── Brand ── */
  .brand-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 44px;
  }

  /* Square rounded card logo — matches screenshot exactly */
  .brand-logo {
    width: 96px;
    height: 96px;
    background: #76f4e0;
    border-radius: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 28px;
  }
  .brand-logo ion-icon {
    font-size: 52px;
    color: #0b2d38;
  }

  .brand-name {
    font-family: 'Manrope', sans-serif;
    font-weight: 800;
    font-size: 2.1rem;
    letter-spacing: -0.02em;
    color: #76f4e0;
    margin: 0 0 8px;
    text-align: center;
  }
  .brand-sub {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: rgba(118, 244, 224, 0.55);
    margin: 0;
    text-align: center;
  }

  /* ── Form ── */
  .form-section {
    width: 100%;
    max-width: 420px;
  }

  .field-group { margin-bottom: 20px; }

  .field-label {
    display: block;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: #76f4e0;
    margin-bottom: 10px;
  }

  /* Ionic IonInput deep overrides */
  .mo-input {
    --background: rgba(0, 60, 75, 0.70);
    --color: rgba(255, 255, 255, 0.85);
    --placeholder-color: rgba(118, 244, 224, 0.35);
    --placeholder-opacity: 1;
    --border-radius: 12px;
    --padding-start: 16px;
    --padding-end: 16px;
    --padding-top: 16px;
    --padding-bottom: 16px;
    --border-color: rgba(118, 244, 224, 0.12);
    --border-width: 1.5px;
    --border-style: solid;
    --highlight-color-focused: #76f4e0;
    --highlight-height: 0px;
    font-size: 0.92rem;
    border-radius: 12px;
  }
  .mo-input ion-icon[slot="start"] {
    color: rgba(118, 244, 224, 0.50);
    font-size: 22px;
    margin-right: 6px;
  }
  /* Password toggle colour */
  .mo-input ion-input-password-toggle {
    color: rgba(118, 244, 224, 0.50);
  }

  /* ── CTA button ── */
  .cta-wrap {
    margin-top: 28px;
    margin-bottom: 0;
  }
  .cta-btn {
    --background: linear-gradient(to right, #00897b, #006b5f);
    --background-activated: linear-gradient(to right, #007a6e, #005f54);
    --color: #e0faf5;
    --border-radius: 12px;
    --padding-top: 20px;
    --padding-bottom: 20px;
    --box-shadow: 0 8px 24px rgba(0, 0, 0, 0.30);
    font-family: 'Manrope', sans-serif;
    font-weight: 800;
    font-size: 0.85rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    width: 100%;
    margin: 0;
  }
  .cta-btn::part(native) { border-radius: 12px; }

  /* ── Aux row ── */
  .aux-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
  }

  .biometric-btn {
    --color: rgba(255, 255, 255, 0.60);
    --background: transparent;
    --padding-start: 0;
    --padding-end: 0;
    --box-shadow: none;
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    height: auto;
    margin: 0;
  }
  .biometric-icon-wrap {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: rgba(118, 244, 224, 0.08);
    border-radius: 10px;
    margin-right: 10px;
  }
  .biometric-icon-wrap ion-icon { font-size: 22px; color: rgba(255,255,255,0.60); }

  .recovery-link {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: rgba(255, 255, 255, 0.40);
    cursor: pointer;
    background: none;
    border: none;
    padding: 0;
  }

  /* ── Footer — pushed to bottom ── */
  .footer-spacer { flex: 1; }

  .footer-panel {
    width: 100%;
    max-width: 420px;
    padding-top: 24px;
    padding-bottom: 8px;
  }
  .glass-panel {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(118, 244, 224, 0.10);
    border-radius: 14px;
    padding: 16px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .glass-label {
    font-size: 9px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: rgba(118, 244, 224, 0.65);
    margin: 0 0 6px;
  }
  .status-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .pulse-dot {
    width: 7px;
    height: 7px;
    background: #76f4e0;
    border-radius: 50%;
    animation: pulse 2s ease-in-out infinite;
    flex-shrink: 0;
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.35; }
  }
  .status-text {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #ffffff;
  }
  .glass-right { text-align: right; }
  .version-text {
    font-size: 9px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: rgba(118, 244, 224, 0.65);
    margin: 0 0 6px;
  }
  .copy-text {
    font-size: 10px;
    font-weight: 500;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.38);
    margin: 0;
  }
`;

// ─── Sub-components ───────────────────────────────────────────────────────────

function BrandSection() {
  return (
    <div className="brand-section">
      <div className="brand-logo">
        <IonIcon icon={waterOutline} />
      </div>
      <h1 className="brand-name">Marine Observer</h1>
      <p className="brand-sub">Submerged Research Laboratory</p>
    </div>
  );
}

function LoginForm() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
const router = useIonRouter();

  return (
    <div className="form-section">
      {/* Email */}
      <div className="field-group">
        <label className="field-label" htmlFor="mo-email">User Identifier</label>
        <IonInput
          id="mo-email"
          className="mo-input"
          type="email"
          placeholder="researcher@lab.marine"
          value={email}
          onIonInput={(e) => setEmail(e.detail.value ?? "")}
          fill="outline"
        >
          <IonIcon slot="start" icon={atOutline} aria-hidden="true" />
        </IonInput>
      </div>

      {/* Password */}
      <div className="field-group">
        <label className="field-label" htmlFor="mo-password">Security Protocol</label>
        <IonInput
          id="mo-password"
          className="mo-input"
          type="password"
          placeholder="••••••••••••"
          value={password}
          onIonInput={(e) => setPassword(e.detail.value ?? "")}
          fill="outline"
        >
          <IonIcon slot="start" icon={lockClosedOutline} aria-hidden="true" />
          <IonInputPasswordToggle slot="end" />
        </IonInput>
      </div>

      {/* CTA */}
      <div className="cta-wrap">
        <IonButton className="cta-btn" expand="block" onClick={() => {
          const username = import.meta.env.VITE_USERNAME;
          const passwordEnv = import.meta.env.VITE_PASSWORD;
         
          if (email === username && password === passwordEnv) {
          router.push("/dashboard","forward", "replace");
          } else {
            alert("Invalid credentials. Please try again.");
          }

        }}>
          Initialize Session
          <IonIcon slot="end" icon={arrowForward} />
        </IonButton>
      </div>

      {/* Biometric / Recovery */}
      <div className="aux-row">
        <IonButton className="biometric-btn" fill="clear" size="small">
          <span className="biometric-icon-wrap">
            <IonIcon icon={fingerPrint} />
          </span>
          <IonLabel>Biometric Access</IonLabel>
        </IonButton>
        <button className="recovery-link">Key Recovery</button>
      </div>
    </div>
  );
}

function FooterPanel() {
  return (
    <div className="footer-panel">
      <div className="glass-panel">
        <div>
          <p className="glass-label">System Status</p>
          <div className="status-row">
            <div className="pulse-dot" />
            <span className="status-text">Encrypted Node</span>
          </div>
        </div>
        <div className="glass-right">
          <p className="version-text">Deployment v4.2.0</p>
          <p className="copy-text">© 2024 Observer Labs</p>
        </div>
      </div>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function MarineObserverLogin() {
  return (
    <IonApp>
      <style>{STYLES}</style>
      <IonPage className="login-page">
        <IonContent className="login-content" scrollY={false}>
          <div className="login-canvas">
            <BrandSection />
            <LoginForm />
            {/* Pushes footer to the bottom */}
            <div className="footer-spacer" />
            <FooterPanel />
          </div>
        </IonContent>
      </IonPage>
    </IonApp>
  );
}