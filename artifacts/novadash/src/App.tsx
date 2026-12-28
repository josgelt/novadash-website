import React from "react";
import { I18nProvider } from "./i18n";
import { Layout } from "./components/layout/Layout";
import { Route, Switch, Router } from "wouter";

import Home from "./pages/Home";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import EarlyAccess from "./pages/EarlyAccess";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Avv from "./pages/Avv";
import Imprint from "./pages/Imprint";
import Uptime from "./pages/Uptime";
import { LabelsGuide, TrackingGuide, BillbeeAlternative, ReturnsPortal } from "./pages/Guide";
import NotFound from "./pages/not-found";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// ssrPath: set only by src/entry-server.tsx when pre-rendering at build time.
// The Router wraps the Layout so header and footer links know the location too,
// and the I18nProvider, because the English addresses decide the language.
function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <Router base={base} ssrPath={ssrPath}>
      <I18nProvider>
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/funktionen" component={Features} />
          <Route path="/preise" component={Pricing} />
          <Route path="/ueber-uns" component={About} />
          <Route path="/kontakt" component={Contact} />
          <Route path="/early-access" component={EarlyAccess} />
          <Route path="/datenschutz" component={Privacy} />
          <Route path="/agb" component={Terms} />
          <Route path="/avv" component={Avv} />
          {/* English addresses of the same two pages (src/i18n/english-paths.ts) */}
          <Route path="/en/privacy" component={Privacy} />
          <Route path="/en/dpa" component={Avv} />
          <Route path="/impressum" component={Imprint} />
          <Route path="/status" component={Uptime} />
          <Route path="/versandetiketten-drucken" component={LabelsGuide} />
          <Route path="/sendungsnummern-uebertragen" component={TrackingGuide} />
          <Route path="/billbee-alternative" component={BillbeeAlternative} />
          <Route path="/retourenportal" component={ReturnsPortal} />
          <Route component={NotFound} />
        </Switch>
      </Layout>
      </I18nProvider>
    </Router>
  );
}

export default App;
