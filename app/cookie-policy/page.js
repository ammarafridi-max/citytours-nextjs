import LegalPage from "../components/LegalPage";

export const metadata = {
  title: "Cookie Policy – City Tours UAE",
  description: "Learn how City Tours UAE uses cookies and similar tracking technologies on our website.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      subtitle="This policy explains how we use cookies and similar technologies on our website."
      lastUpdated="1 January 2025"
    >
      <h2>1. What Are Cookies?</h2>
      <p>
        Cookies are small text files that are placed on your device (computer, tablet, or
        smartphone) when you visit a website. They are widely used to make websites work more
        efficiently, to remember your preferences, and to provide information to the website owner
        about how the site is being used.
      </p>
      <p>
        Similar technologies such as pixel tags, web beacons, and local storage may also be used
        and are covered by this policy.
      </p>

      <h2>2. How We Use Cookies</h2>
      <p>We use cookies for the following purposes:</p>

      <h3>Strictly Necessary Cookies</h3>
      <p>
        These cookies are essential for the website to function. They enable core functionality
        such as security, session management, and booking processes. You cannot opt out of these
        cookies as the website cannot function without them.
      </p>
      <ul>
        <li>Session cookies to maintain your booking session.</li>
        <li>Security cookies to prevent fraudulent use of our services.</li>
        <li>Load balancing cookies to ensure stable website performance.</li>
      </ul>

      <h3>Performance & Analytics Cookies</h3>
      <p>
        These cookies help us understand how visitors interact with our website by collecting
        and reporting anonymised information. This helps us improve our website and services.
      </p>
      <ul>
        <li>Google Analytics — to track page views, session duration, and user behaviour.</li>
        <li>Heatmap tools — to understand how users navigate and interact with pages.</li>
      </ul>

      <h3>Functional Cookies</h3>
      <p>
        These cookies enable enhanced functionality and personalisation, such as remembering
        your preferred language or destination.
      </p>
      <ul>
        <li>Language and region preference cookies.</li>
        <li>Search preference cookies (e.g. last selected destination).</li>
      </ul>

      <h3>Marketing & Targeting Cookies</h3>
      <p>
        These cookies are used to deliver advertisements relevant to your interests and to
        track the effectiveness of our marketing campaigns. They may be set by us or by
        trusted third-party advertising partners.
      </p>
      <ul>
        <li>Facebook Pixel — to measure conversions from Facebook and Instagram ads.</li>
        <li>Google Ads remarketing tags — to show relevant ads to past visitors.</li>
        <li>Social media sharing cookies.</li>
      </ul>

      <h2>3. First-Party vs Third-Party Cookies</h2>
      <p>
        <strong>First-party cookies</strong> are set directly by citytours.ae. <strong>Third-party
        cookies</strong> are set by our partners (such as Google and Facebook) when you interact
        with content or features on our site provided by those parties. Third-party cookies are
        governed by the respective third parties&apos; privacy policies.
      </p>

      <h2>4. Cookie Retention</h2>
      <p>
        Cookies are either <strong>session cookies</strong> (deleted when you close your browser)
        or <strong>persistent cookies</strong> (stored on your device for a set period). The
        retention period varies by cookie type:
      </p>
      <ul>
        <li>Session cookies: deleted at end of browser session.</li>
        <li>Preference cookies: typically 1 year.</li>
        <li>Analytics cookies: typically 2 years.</li>
        <li>Marketing cookies: typically 90 days to 2 years depending on the platform.</li>
      </ul>

      <h2>5. Managing Cookies</h2>
      <p>
        You can control and manage cookies in several ways:
      </p>
      <ul>
        <li>
          <strong>Browser settings:</strong> Most browsers allow you to refuse or delete cookies
          through their settings. Please note that disabling cookies may affect the functionality
          of our website.
        </li>
        <li>
          <strong>Google Analytics opt-out:</strong> You can install the{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
            Google Analytics opt-out browser add-on
          </a>.
        </li>
        <li>
          <strong>Advertising preferences:</strong> You can manage your ad preferences via{" "}
          <a href="https://www.youronlinechoices.com" target="_blank" rel="noopener noreferrer">
            Your Online Choices
          </a>.
        </li>
      </ul>
      <p>
        Instructions for managing cookies in popular browsers:
      </p>
      <ul>
        <li>Google Chrome: Settings &gt; Privacy and security &gt; Cookies and other site data</li>
        <li>Mozilla Firefox: Options &gt; Privacy & Security &gt; Cookies and Site Data</li>
        <li>Apple Safari: Preferences &gt; Privacy &gt; Manage Website Data</li>
        <li>Microsoft Edge: Settings &gt; Privacy, search, and services &gt; Cookies</li>
      </ul>

      <h2>6. Updates to This Policy</h2>
      <p>
        We may update this Cookie Policy from time to time to reflect changes in technology,
        legislation, or our practices. We encourage you to review this page periodically.
        Continued use of our website after any changes constitutes acceptance of those changes.
      </p>

      <h2>7. Contact Us</h2>
      <p>
        If you have any questions about our use of cookies, please contact us at{" "}
        <a href="mailto:info@citytours.ae">info@citytours.ae</a> or call{" "}
        <a href="tel:+971569964924">+971 56 996 4924</a>.
      </p>
    </LegalPage>
  );
}
