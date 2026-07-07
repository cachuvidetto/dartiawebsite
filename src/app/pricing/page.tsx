import { Check, Users, Building2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'Pricing | PowerFlow Studio - Daratia Electronics',
  description: 'Choose the right PowerFlow Studio license for you. Individual and Enterprise plans available with flexible seat options.',
};

export default function PricingPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className="container">
          <h1>Simple, Transparent <span className="text-gradient">Pricing</span></h1>
          <p className={styles.subtitle}>Choose the plan that fits your needs. All plans include lifetime updates for the licensed major version.</p>
        </div>
      </section>

      <section className={`section ${styles.pricingSection}`}>
        <div className="container">
          <div className={styles.pricingGrid}>

            {/* Individual Plan */}
            <div className={styles.pricingCard}>
              <div className={styles.planIcon}>
                <Users size={24} />
              </div>
              <h3 className={styles.planName}>Individual</h3>
              <p className={styles.planDesc}>For freelance engineers and hobbyists working on personal projects.</p>
              <div className={styles.planPrice}>
                <span className={styles.currency}>€</span>
                <span className={styles.amount}>149</span>
                <span className={styles.period}>/seat</span>
              </div>
              <ul className={styles.featureList}>
                <li><Check size={16} /> Single user license</li>
                <li><Check size={16} /> All simulation features</li>
                <li><Check size={16} /> Export reports (PDF/CSV)</li>
                <li><Check size={16} /> Email support</li>
                <li><Check size={16} /> Free minor updates</li>
              </ul>
              <a href="http://localhost:3000/register" className={`btn btn-outline ${styles.planBtn}`}>
                Get Started <ArrowRight size={16} />
              </a>
            </div>

            {/* Enterprise Plan */}
            <div className={`${styles.pricingCard} ${styles.featured}`}>
              <div className={styles.popularBadge}>Most Popular</div>
              <div className={styles.planIcon}>
                <Building2 size={24} />
              </div>
              <h3 className={styles.planName}>Enterprise</h3>
              <p className={styles.planDesc}>For teams and companies with multiple engineers working together.</p>
              <div className={styles.planPrice}>
                <span className={styles.currency}>€</span>
                <span className={styles.amount}>99</span>
                <span className={styles.period}>/seat</span>
              </div>
              <p className={styles.seatNote}>Minimum 5 seats • Volume discounts available</p>
              <ul className={styles.featureList}>
                <li><Check size={16} /> Multi-seat license</li>
                <li><Check size={16} /> All simulation features</li>
                <li><Check size={16} /> Export reports (PDF/CSV)</li>
                <li><Check size={16} /> Priority support</li>
                <li><Check size={16} /> Free minor updates</li>
                <li><Check size={16} /> License management portal</li>
                <li><Check size={16} /> Custom invoicing</li>
              </ul>
              <a href="http://localhost:3000/register" className={`btn btn-primary ${styles.planBtn}`}>
                Get Started <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* FAQ */}
          <div className={styles.faqSection}>
            <h2 style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Frequently Asked <span className="text-gradient">Questions</span></h2>
            <div className={styles.faqGrid}>
              <div className={styles.faqItem}>
                <h4>How does license activation work?</h4>
                <p>After purchase, you receive a license file and an activation code via email. Apply both within PowerFlow Studio to unlock the full version.</p>
              </div>
              <div className={styles.faqItem}>
                <h4>Can I transfer my license?</h4>
                <p>Individual licenses are tied to one machine. Enterprise licenses can be managed and reassigned through the license portal.</p>
              </div>
              <div className={styles.faqItem}>
                <h4>Is there a free trial?</h4>
                <p>Yes! Download PowerFlow Studio and use it in trial mode with limited features before purchasing a license.</p>
              </div>
              <div className={styles.faqItem}>
                <h4>What payment methods do you accept?</h4>
                <p>We accept all major credit cards, SEPA bank transfer, and PayPal. Enterprise customers can request custom invoicing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
