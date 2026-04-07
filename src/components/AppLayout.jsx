

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonLabel,
} from "@ionic/react";
import { useHistory, useLocation } from "react-router-dom";
import {
  gridOutline,
  grid,
  addCircleOutline,
  addCircle,
  eyeOutline,
  eye,
  timeOutline,
  time,
  personOutline,
  person,
  ellipsisVertical,
  waterOutline,
} from "ionicons/icons";

// ─── Styles ───────────────────────────────────────────────────────────────────

const LAYOUT_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Public+Sans:wght@400;500;600&display=swap');

  /* ── Shared header ── */
  .app-toolbar {
    --background: #ffffff;
    --border-color: #e8eaeb;
    --padding-start: 16px;
    --padding-end: 12px;
  }
  .app-toolbar-logo {
    display: flex; align-items: center; gap: 8px;
  }
  .app-toolbar-logo ion-icon { font-size: 22px; color: #006b5f; }
  .app-toolbar-title {
    font-family: 'Manrope', sans-serif;
    font-weight: 800; font-size: 1rem;
    letter-spacing: -0.02em; color: #191c1d;
  }

  /* ── Shared bottom nav ── */
  .app-tab-bar {
    position: fixed;
    bottom: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-top: 1px solid #e8eaeb;
    box-shadow: 0 -4px 16px rgba(0,0,0,0.05);
    height: 64px;
    padding-bottom: env(safe-area-inset-bottom);
  }
  .app-tab-item {
    flex: 1;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 3px; cursor: pointer;
    border: none; background: transparent;
    font-family: 'Public Sans', sans-serif;
    font-size: 9px; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.06em;
    color: #70787c;
    transition: color 0.15s;
    padding: 6px 4px;
    border-radius: 0;
  }
  .app-tab-item ion-icon { font-size: 22px; }
  .app-tab-item.active {
    color: #003544;
    background: #e0faf5;
    border-radius: 14px;
    margin: 6px 4px;
    height: calc(100% - 12px);
    flex: unset;
    width: 72px;
  }

  /* ── Layout shell ── */
  .app-layout-shell {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
  .app-layout-content {
    flex: 1;
    overflow: hidden;
    padding-bottom: 64px; /* height of tab bar */
  }
`;

// ─── Nav items ────────────────────────────────────────────────────────────────

const NAV_TABS = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/dashboard",
    icon: gridOutline,
    iconActive: grid,
  },
  {
    id: "observe",
    label: "Observe",
    path: "/observe",
    icon: addCircleOutline,
    iconActive: addCircle,
  },
  {
    id: "templates",
    label: "Templates",
    path: "/templates",
    icon: personOutline,
    iconActive: person,
  },
  {
    id: "species",
    label: "Species",
    path: "/species",
    icon: eyeOutline,
    iconActive: eye,
  },
  {
    id: "history",
    label: "History",
    path: "/history",
    icon: timeOutline,
    iconActive: time,
  },
];

// ─── AppHeader ────────────────────────────────────────────────────────────────

export function AppHeader() {
  return (
    <IonHeader translucent>
      <IonToolbar className="app-toolbar">
        <IonTitle>
          <div className="app-toolbar-logo">
            <IonIcon icon={waterOutline} />
            <span className="app-toolbar-title">Marine Observer</span>
          </div>
        </IonTitle>
        <IonButtons slot="end">
          <IonButton fill="clear">
            <IonIcon
              slot="icon-only"
              icon={ellipsisVertical}
              style={{ color: "#40484c" }}
            />
          </IonButton>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
}

// ─── AppTabBar ────────────────────────────────────────────────────────────────

export function AppTabBar() {
  const history  = useHistory();
  const location = useLocation();

  function isActive(path) {
    return location.pathname === path;
  }

  return (
    <div className="app-tab-bar">
      {NAV_TABS.map((tab) => {
        const active = isActive(tab.path);
        return (
          <button
            key={tab.id}
            className={`app-tab-item ${active ? "active" : ""}`}
            onClick={() => history.push(tab.path)}
          >
            <IonIcon icon={active ? tab.iconActive : tab.icon} />
            <IonLabel>{tab.label}</IonLabel>
          </button>
        );
      })}
    </div>
  );
}

// ─── AppLayout (default export) ───────────────────────────────────────────────

export default function AppLayout({ children }) {
  return (
    <>
      <style>{LAYOUT_STYLES}</style>
      <div className="app-layout-shell">
        <AppHeader />
        <div className="app-layout-content">
          {children}
        </div>
        <AppTabBar />
      </div>
    </>
  );
}