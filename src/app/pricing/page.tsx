import { Check, Users, Building2, ArrowRight, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import styles from './page.module.css';
import PricingCalculator from './PricingCalculator';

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
          <p className={styles.subtitle}>All plans include a lifetime permanent license for the software itself, with optional extensions for updates.</p>
        </div>
      </section>

      <section className={`section ${styles.pricingSection}`}>
        <div className="container">
          
          {/* Interactive Calculator Component */}
          <PricingCalculator />

          {/* Reference Pricing Tables */}
          <div className={styles.tablesContainer}>
            <div className={styles.tableCard}>
              <h3 className={styles.tableTitle}>License Pricing Plans</h3>
              <p className={styles.tableSubtitle}>Updates Included by default</p>
              <div className={styles.tableWrapper}>
                <table className={styles.pricingTable}>
                  <thead>
                    <tr>
                      <th>Plan</th>
                      <th>Seats</th>
                      <th style={{ textAlign: 'right' }}>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className={styles.planCol}>
                          <span className={styles.planColName}>Single User</span>
                        </div>
                      </td>
                      <td>1 Seat</td>
                      <td style={{ textAlign: 'right' }} className={styles.tablePriceVal}>590 €</td>
                    </tr>
                    <tr>
                      <td>
                        <div className={styles.planCol}>
                          <span className={styles.planColName}>Team</span>
                        </div>
                      </td>
                      <td>2–4 Seats</td>
                      <td style={{ textAlign: 'right' }} className={styles.tablePriceVal}>From 1,040 €</td>
                    </tr>
                    <tr>
                      <td>
                        <div className={styles.planCol}>
                          <span className={styles.planColName}>Company</span>
                        </div>
                      </td>
                      <td>5+ Seats</td>
                      <td style={{ textAlign: 'right' }} className={styles.tablePriceVal}>From 2,190 €</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className={styles.tableCard}>
              <h3 className={styles.tableTitle}>Update Extensions</h3>
              <p className={styles.tableSubtitle}>Keep receiving updates & support</p>
              <div className={styles.tableWrapper}>
                <table className={styles.pricingTable}>
                  <thead>
                    <tr>
                      <th>Update Extension</th>
                      <th style={{ textAlign: 'right' }}>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>+1 Year Updates</td>
                      <td style={{ textAlign: 'right' }} className={styles.tablePriceVal}>from 99 €</td>
                    </tr>
                    <tr>
                      <td>+2 Years Updates</td>
                      <td style={{ textAlign: 'right' }} className={styles.tablePriceVal}>from 179 €</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className={styles.faqSection}>
            <h2 style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Frequently Asked <span className="text-gradient">Questions</span></h2>
            <div className={styles.faqGrid}>
              <div className={styles.faqItem}>
                <h4>What is a Permanent License?</h4>
                <p>A permanent license allows you to use the specific version of PowerFlow Studio you purchased forever. The software itself has no expiration date.</p>
              </div>
              <div className={styles.faqItem}>
                <h4>How do Update Extensions work?</h4>
                <p>Each license includes major version updates for a limited period. Purchasing a +1 or +2 Year Updates Extension guarantees that you will receive all software updates and support during that time.</p>
              </div>
              <div className={styles.faqItem}>
                <h4>Can I manage licenses for my team?</h4>
                <p>Yes. After purchasing a multi-seat Team or Company license, you will have access to the license management portal to invite members and assign seats.</p>
              </div>
              <div className={styles.faqItem}>
                <h4>What payment methods are supported?</h4>
                <p>We accept SEPA bank transfers, major credit cards, and PayPal. For larger company orders, custom corporate invoicing is available upon request.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
