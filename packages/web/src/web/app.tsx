import { Route, Router, Switch } from "wouter";
import { Provider } from "./components/provider";
import { AgentFeedback } from "@runablehq/website-runtime";
import { Action, Intro, Layout } from "./components/cake-site";
import { CakeBoxReveal } from "./components/cake-box-reveal";
import Home from "./pages/index";
import About from "./pages/about";
import Gallery from "./pages/gallery";
import Testimonials from "./pages/testimonials";
import Contact from "./pages/contact";
import Privacy from "./pages/privacy";

export default function App() {
  return (
    <Router base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Provider>
        <Layout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/gallery" component={Gallery} />
            <Route path="/testimonials" component={Testimonials} />
            <Route path="/contact" component={Contact} />
            <Route path="/privacy" component={Privacy} />
            <Route>
              <Intro
                tag="Page not found"
                title="This Page’s Gone"
                italic="Missing."
                copy="You can still browse Sheila’s cakes or return to the home page."
              />
              <div className="wrap section">
                <Action href="/">Back to home</Action>
              </div>
            </Route>
          </Switch>
        </Layout>
        <CakeBoxReveal />
        {import.meta.env.DEV && <AgentFeedback />}
      </Provider>
    </Router>
  );
}
