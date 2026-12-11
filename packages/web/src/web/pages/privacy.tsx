import { call, External, Intro, phone } from "../components/cake-site";
import { openAnalyticsSettings } from "../components/analytics-consent";

export default function Privacy() {
  return (
    <>
      <Intro tag="Your privacy" title="Privacy" italic="Policy." copy="How Sheila Jonck’s Designer Cakes handles website analytics and cake enquiries." />
      <article className="wrap section privacy-copy">
        <section>
          <h2>Optional website analytics</h2>
          <p>
            Analytics are off unless you choose <strong>Accept analytics</strong>. If you accept,
            we use Runable Analytics, powered by One Dollar Stats, to count visits, see which pages
            are used and understand what brings visitors to the site. The tracker may send the
            page path, referring link and campaign tags from a link you followed. Like other
            web services, the analytics collector receives your IP address and browser information
            when your browser connects. The site does not send cake enquiry form entries to analytics.
          </p>
          <p>Read the <External href="https://onedollarstats.com/privacy">One Dollar Stats Privacy Notice</External> for details on its handling and retention of information.</p>
        </section>
        <section>
          <h2>Change your choice</h2>
          <p>
            This site saves your choice in local storage in this browser so it can remember it on
            future visits. Rejecting analytics does not affect browsing or cake enquiries. You can
            change your choice here or from the footer. Turning analytics off stops future tracking
            from this site; it does not erase information already sent. Clearing your site data or
            using a different browser may bring the banner back.
          </p>
          <button type="button" className="button button-outline" onClick={openAnalyticsSettings}>Open analytics settings</button>
        </section>
        <section>
          <h2>Cake enquiries and external links</h2>
          <p>
            The enquiry form creates a WhatsApp draft rather than submitting details to a website
            database. You can review the draft before sending it. Sheila uses the details you send
            to respond, prepare a quote and, if you order, arrange your cake. WhatsApp and other
            external services have their own privacy policies. See the <External href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp Privacy Policy</External>.
          </p>
        </section>
        <section>
          <h2>Website hosting</h2>
          <p>
            The public website is hosted on GitHub Pages. GitHub logs visitor IP addresses for
            security even when optional analytics are off. See the <External href="https://docs.github.com/site-policy/privacy-policies/github-privacy-statement">GitHub Privacy Statement</External>.
          </p>
        </section>
        <section>
          <h2>Questions or requests</h2>
          <p>
            Contact Sheila Jonck’s Designer Cakes in George, South Africa, at <a href={call}>{phone}</a>
            {" "}to ask about your information or request access, correction or deletion where applicable.
            You can also contact the <External href="https://inforegulator.org.za/">Information Regulator of South Africa</External> about a privacy concern.
          </p>
        </section>
      </article>
    </>
  );
}
