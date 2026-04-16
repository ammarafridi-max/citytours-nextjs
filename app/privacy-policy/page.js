import LegalPage from "../components/LegalPage";

export const metadata = {
  title: "Privacy Policy – City Tours UAE",
  description: "Learn how City Tours UAE collects, uses, and protects your personal data.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="We respect your privacy and are committed to protecting your personal data."
      lastUpdated="1 January 2025"
    >
      <h2>1. Who We Are</h2>
      <p>
        City Tours UAE (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a tour operator based at Sarah Tower,
        Office No. 1, Maleha St, Muwaileh, Sharjah, UAE. We operate the website citytours.ae
        and related booking services.
      </p>
      <p>
        If you have any questions about how we handle your data, please contact us at{" "}
        <a href="mailto:info@citytours.ae">info@citytours.ae</a>.
      </p>

      <h2>2. What Data We Collect</h2>
      <p>We collect the following categories of personal data:</p>
      <ul>
        <li><strong>Identity data:</strong> first name, last name, title.</li>
        <li><strong>Contact data:</strong> email address, phone number, postal address.</li>
        <li><strong>Transaction data:</strong> details about bookings and payments made.</li>
        <li><strong>Technical data:</strong> IP address, browser type, device information, pages visited, and referring URLs.</li>
        <li><strong>Marketing preferences:</strong> your preferences for receiving marketing communications from us.</li>
        <li><strong>Communications data:</strong> records of correspondence if you contact us.</li>
      </ul>

      <h2>3. How We Collect Your Data</h2>
      <ul>
        <li><strong>Direct interactions:</strong> when you make a booking, fill in a form, or contact us by email or phone.</li>
        <li><strong>Automated technologies:</strong> cookies and similar technologies when you visit our website (see our <a href="/cookie-policy">Cookie Policy</a>).</li>
        <li><strong>Third parties:</strong> payment processors, analytics providers, and booking platform partners.</li>
      </ul>

      <h2>4. How We Use Your Data</h2>
      <p>We use your personal data for the following purposes:</p>
      <ul>
        <li>To process and manage your tour bookings.</li>
        <li>To communicate with you about your bookings and respond to enquiries.</li>
        <li>To send you marketing communications where you have opted in.</li>
        <li>To improve our website, services, and customer experience.</li>
        <li>To comply with legal obligations.</li>
        <li>To detect and prevent fraud.</li>
      </ul>

      <h2>5. Legal Basis for Processing</h2>
      <p>We process your personal data on the following legal grounds:</p>
      <ul>
        <li><strong>Performance of a contract:</strong> processing is necessary to fulfil your booking.</li>
        <li><strong>Legitimate interests:</strong> improving our services and preventing fraud.</li>
        <li><strong>Consent:</strong> for marketing communications and non-essential cookies.</li>
        <li><strong>Legal obligation:</strong> where required by UAE law.</li>
      </ul>

      <h2>6. Sharing Your Data</h2>
      <p>
        We do not sell your personal data. We may share your data with trusted third parties only
        where necessary to deliver our services, including:
      </p>
      <ul>
        <li>Payment processors (for handling transactions securely).</li>
        <li>Tour and activity operators (to fulfil your booking).</li>
        <li>IT and hosting providers (to maintain our systems).</li>
        <li>Analytics providers (to understand website usage).</li>
        <li>Regulatory authorities (where legally required).</li>
      </ul>
      <p>
        All third parties are required to process your data securely and only for the purposes
        we specify.
      </p>

      <h2>7. Data Retention</h2>
      <p>
        We retain your personal data only for as long as necessary to fulfil the purposes for
        which it was collected, including satisfying any legal, accounting, or reporting requirements.
        Booking records are typically retained for 7 years in line with UAE commercial regulations.
      </p>

      <h2>8. Your Rights</h2>
      <p>Under applicable data protection law, you have the right to:</p>
      <ul>
        <li>Request access to your personal data.</li>
        <li>Request correction of inaccurate data.</li>
        <li>Request erasure of your data (where applicable).</li>
        <li>Object to or restrict certain processing.</li>
        <li>Withdraw consent at any time (where processing is based on consent).</li>
        <li>Lodge a complaint with a relevant data protection authority.</li>
      </ul>
      <p>
        To exercise any of these rights, please contact us at{" "}
        <a href="mailto:info@citytours.ae">info@citytours.ae</a>.
      </p>

      <h2>9. Security</h2>
      <p>
        We implement appropriate technical and organisational measures to protect your personal
        data against accidental loss, unauthorised access, alteration, or disclosure. Payment
        transactions are encrypted using industry-standard SSL/TLS technology.
      </p>

      <h2>10. Third-Party Links</h2>
      <p>
        Our website may contain links to third-party websites. We are not responsible for the
        privacy practices of those sites and encourage you to review their privacy policies.
      </p>

      <h2>11. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify you of significant
        changes by posting a notice on our website or by email. Continued use of our services
        after changes constitutes acceptance of the updated policy.
      </p>

      <h2>12. Contact Us</h2>
      <p>
        For any privacy-related questions or requests, please contact:{" "}
        <a href="mailto:info@citytours.ae">info@citytours.ae</a> or call{" "}
        <a href="tel:+971569964924">+971 56 996 4924</a>.
      </p>
    </LegalPage>
  );
}
