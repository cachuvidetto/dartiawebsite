import styles from './page.module.css';

export const metadata = {
  title: 'Privacy Policy | Daratia Electronics',
  description: 'Privacy Policy for Daratia Electronics and PowerFlow Studio, compliant with GDPR and EU regulations.',
};

export default function PrivacyPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className="container">
          <h1>Privacy <span className="text-gradient">Policy</span></h1>
          <p className={styles.subtitle}>How we collect, use, and protect your personal data.</p>
        </div>
      </section>

      <section className={`section ${styles.legalContent}`}>
        <div className="container">
          <div className={styles.legalCard}>
            <p className={styles.lastUpdated}>Last updated: July 2026</p>

            <h2>1. Data Controller</h2>
            <p>
              Daratia Electronics<br />
              [Address], Germany<br />
              Email: info@daratia.com
            </p>

            <h2>2. What Data We Collect</h2>
            <p>We collect personal data only when necessary to provide our services:</p>
            <ul>
              <li><strong>Account Data:</strong> Name, email address, company name (when purchasing a license)</li>
              <li><strong>Payment Data:</strong> Processed securely by our payment provider. We do not store credit card details.</li>
              <li><strong>Usage Data:</strong> Browser type, IP address, pages visited (only with your consent via cookies)</li>
              <li><strong>Contact Data:</strong> Name, email, and message content when using our contact form</li>
            </ul>

            <h2>3. Purpose and Legal Basis</h2>
            <p>We process your data based on:</p>
            <ul>
              <li><strong>Contract fulfillment (Art. 6(1)(b) GDPR):</strong> To deliver licenses, provide support, and manage your account.</li>
              <li><strong>Consent (Art. 6(1)(a) GDPR):</strong> For analytics cookies and marketing communications.</li>
              <li><strong>Legitimate interest (Art. 6(1)(f) GDPR):</strong> To improve our website and protect against fraud.</li>
            </ul>

            <h2>4. Cookies</h2>
            <p>
              Our website uses essential cookies required for functionality. Analytics and tracking cookies are only
              activated after you provide explicit consent through our cookie banner.
            </p>

            <h2>5. Data Sharing</h2>
            <p>
              We do not sell your personal data. We may share data with:
            </p>
            <ul>
              <li>Payment processors for transaction handling</li>
              <li>Email service providers for license delivery</li>
              <li>Hosting providers (servers located within the EU)</li>
            </ul>

            <h2>6. Data Retention</h2>
            <p>
              We retain your personal data only as long as necessary for the purposes stated above, or as required
              by law (e.g., tax records: 10 years in Germany).
            </p>

            <h2>7. Your Rights (GDPR)</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal data (Art. 15 GDPR)</li>
              <li>Rectify inaccurate data (Art. 16 GDPR)</li>
              <li>Request deletion (Art. 17 GDPR)</li>
              <li>Restrict processing (Art. 18 GDPR)</li>
              <li>Data portability (Art. 20 GDPR)</li>
              <li>Object to processing (Art. 21 GDPR)</li>
              <li>Withdraw consent at any time</li>
            </ul>
            <p>To exercise your rights, contact us at: <a href="mailto:info@daratia.com">info@daratia.com</a></p>

            <h2>8. Data Security</h2>
            <p>
              We use industry-standard encryption (TLS/SSL) and security measures to protect your data.
              All data is stored on servers within the European Union.
            </p>

            <h2>9. Changes to This Policy</h2>
            <p>
              We may update this policy from time to time. Changes will be posted on this page with an updated date.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
