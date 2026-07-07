'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './CookieBanner.module.css';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Small delay for better UX
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('cookie-consent', 'all');
    setIsVisible(false);
  };

  const acceptEssential = () => {
    localStorage.setItem('cookie-consent', 'essential');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className={`${styles.banner} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.topTrace}></div>
      <div className={styles.content}>
        <div className={styles.text}>
          <p>
            🍪 We use cookies to enhance your experience. By clicking &quot;Accept All&quot;, you consent to our use of cookies.
            Read our <Link href="/privacy" className={styles.link}>Privacy Policy</Link> for more information.
          </p>
        </div>
        <div className={styles.actions}>
          <button onClick={acceptEssential} className={styles.btnEssential}>
            Essential Only
          </button>
          <button onClick={acceptAll} className={styles.btnAccept}>
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
