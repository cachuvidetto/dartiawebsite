import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* Top copper trace line */}
      <div className={styles.topTrace}>
        <div className={styles.traceCurrentDot}></div>
      </div>

      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.footerTop}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logoLink}>
              <Image 
                src="/icons/daratia-logo-signature.svg" 
                alt="Daratia Electronics" 
                width={180} 
                height={40}
              />
            </Link>
            <p className={styles.desc}>
              Accelerating electronic circuit design with intuitive power flow visualization and simulation.
            </p>
            <div className={styles.solderRow}>
              <span className={styles.solderDot}></span>
              <span className={styles.solderDot} style={{ animationDelay: '0.5s' }}></span>
              <span className={styles.solderDot} style={{ animationDelay: '1s' }}></span>
            </div>
          </div>
          
          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Product</h4>
            <Link href="#features">Features</Link>
            <Link href="/downloads">Downloads</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/documentation">Documentation</Link>
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Company</h4>
            <Link href="/contact">Contact</Link>
            <Link href="/about">About Us</Link>
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Legal</h4>
            <Link href="/impressum">Impressum</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} Daratia Electronics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
