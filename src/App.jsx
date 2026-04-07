/**
 * App.jsx — Root router with shared AppLayout wrapping all routes.
 */

import { IonApp, IonRouterOutlet } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Redirect, Route, Switch } from "react-router-dom";

import AppLayout from "./components/AppLayout";
import MarineObserverLogin      from "./pages/MarineObserverLogin";
import MarineObserverApp  from "./pages/MarineObserverIonic";
import SurveyTemplateMaker      from "./pages/SurveyTemplateMaker";
// import ObservePage            from "./pages/ObservePage";
// import SpeciesPage            from "./pages/SpeciesPage";
// import HistoryPage            from "./pages/HistoryPage";

export default function App() {
  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Switch>

            {/* ── Public routes (no layout) ── */}
            <Route exact path="/login">
              <MarineObserverLogin />
            </Route>

            {/* ── Protected routes (wrapped in shared layout) ── */}
            <Route exact path="/dashboard">
              <AppLayout>
                <MarineObserverApp />
              </AppLayout>
            </Route>

            <Route exact path="/templates">
              <AppLayout>
                <SurveyTemplateMaker />
              </AppLayout>
            </Route>

            {/* Uncomment as you add more pages:
            <Route exact path="/observe">
              <AppLayout>
                <ObservePage />
              </AppLayout>
            </Route>

            <Route exact path="/species">
              <AppLayout>
                <SpeciesPage />
              </AppLayout>
            </Route>

            <Route exact path="/history">
              <AppLayout>
                <HistoryPage />
              </AppLayout>
            </Route>
            */}

            {/* ── Default redirect ── */}
            <Route exact path="/">
              <Redirect to="/login" />
            </Route>

            {/* ── Catch-all ── */}
            <Route>
              <Redirect to="/login" />
            </Route>

          </Switch>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
}