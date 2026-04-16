import LegalPage from "../components/LegalPage";

export const metadata = {
  title: "Terms & Conditions – City Tours UAE",
  description: "Read the Terms and Conditions for booking tours and activities with City Tours UAE.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      subtitle="Please read these terms carefully before booking any tour or activity with us."
      lastUpdated="1 January 2025"
    >
      <h2>1. Introduction</h2>
      <p>
        These Terms and Conditions (&ldquo;Terms&rdquo;) govern your use of the City Tours UAE website and
        all tour, activity, and excursion bookings made through us. By accessing our website or
        making a booking, you agree to be bound by these Terms. If you do not agree, please do not
        use our services.
      </p>
      <p>
        City Tours UAE is a tour operator registered and operating in the United Arab Emirates.
        Our registered office is at Sarah Tower, Office No. 1, Maleha St, Muwaileh, Sharjah, UAE.
      </p>

      <h2>2. Booking & Confirmation</h2>
      <p>
        A booking is confirmed only when you receive a written confirmation email from City Tours UAE.
        Verbal or phone bookings are not considered confirmed until a written confirmation is issued.
        We reserve the right to decline any booking at our discretion.
      </p>
      <ul>
        <li>All bookings are subject to availability at the time of confirmation.</li>
        <li>You must provide accurate personal information when booking.</li>
        <li>Booking confirmation will be sent to the email address you provide.</li>
        <li>Please check your confirmation carefully and contact us immediately if there are any errors.</li>
      </ul>

      <h2>3. Pricing & Payment</h2>
      <p>
        All prices are quoted in UAE Dirhams (AED) unless otherwise stated. Prices include
        applicable UAE VAT where required. We accept major credit and debit cards, bank transfers,
        and other payment methods as indicated at checkout.
      </p>
      <ul>
        <li>Full payment is required at the time of booking unless otherwise agreed in writing.</li>
        <li>Group bookings of 10 or more persons may be subject to separate pricing and deposit requirements.</li>
        <li>We reserve the right to adjust prices due to changes in government taxes or levies.</li>
        <li>Currency exchange rates, where applicable, are indicative only.</li>
      </ul>

      <h2>4. Cancellations & Refunds</h2>
      <p>
        We understand that plans change. Our cancellation policy is designed to be as fair as
        possible to both guests and our operators.
      </p>
      <ul>
        <li><strong>48+ hours before departure:</strong> Full refund issued.</li>
        <li><strong>24–48 hours before departure:</strong> 50% refund issued.</li>
        <li><strong>Less than 24 hours before departure:</strong> No refund.</li>
        <li><strong>No-show:</strong> No refund.</li>
      </ul>
      <p>
        Refunds will be processed to the original payment method within 7–14 business days.
        Some tours or special experiences may have different cancellation terms, which will be
        clearly stated at the time of booking.
      </p>

      <h2>5. Changes by City Tours UAE</h2>
      <p>
        We reserve the right to make changes to tours where circumstances require, including
        but not limited to weather conditions, safety concerns, or force majeure events. Where
        a significant change is made, we will offer you the choice of an alternative tour or
        a full refund.
      </p>

      <h2>6. Health, Safety & Participation</h2>
      <p>
        Participation in certain activities (such as dune bashing, skydiving, or water sports)
        may require you to meet minimum health and fitness requirements. You are responsible for
        ensuring you are fit to participate. City Tours UAE and its operators reserve the right
        to refuse participation if safety is a concern.
      </p>
      <ul>
        <li>Guests with medical conditions must disclose these at the time of booking.</li>
        <li>Pregnant guests may be excluded from certain activities for safety reasons.</li>
        <li>Guests are expected to follow the instructions of tour guides and operators at all times.</li>
        <li>City Tours UAE is not liable for injuries resulting from failure to follow safety instructions.</li>
      </ul>

      <h2>7. Liability</h2>
      <p>
        City Tours UAE acts as an agent for third-party operators in some cases. While we
        carefully select our partners, we cannot be held liable for the acts or omissions of
        third-party operators beyond what is required by UAE law. Our liability is limited to
        the value of the booking in question.
      </p>

      <h2>8. Intellectual Property</h2>
      <p>
        All content on this website, including text, images, logos, and design, is the property
        of City Tours UAE and is protected by applicable copyright and intellectual property laws.
        Reproduction without written consent is prohibited.
      </p>

      <h2>9. Governing Law</h2>
      <p>
        These Terms are governed by the laws of the United Arab Emirates. Any disputes arising
        from these Terms or from your use of our services shall be subject to the exclusive
        jurisdiction of the courts of Sharjah, UAE.
      </p>

      <h2>10. Contact</h2>
      <p>
        For any questions about these Terms, please contact us at{" "}
        <a href="mailto:info@citytours.ae">info@citytours.ae</a> or call{" "}
        <a href="tel:+971569964924">+971 56 996 4924</a>.
      </p>
    </LegalPage>
  );
}
