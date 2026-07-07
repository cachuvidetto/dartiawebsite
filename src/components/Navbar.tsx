'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <Image 
            src="/icons/Logo.png" 
            alt="Daratia Electronics" 
            width={150} 
            height={35}
            priority
          />
        </Link>

        <nav className={styles.desktopNav}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="#features" className={styles.navLink}>Features</Link>
          <Link href="/downloads" className={styles.navLink}>Downloads</Link>
          <Link href="/pricing" className={styles.navLink}>Pricing</Link>
          <Link href="/documentation" className={styles.navLink}>Docs</Link>
          <Link href="/contact" className={styles.navLink}>Contact</Link>
        </nav>

        <div className={styles.navActions}>
          <a href="http://localhost:3000/login" className={`btn btn-outline ${styles.loginBtn}`}>Login</a>
          <a href="http://localhost:3000/register" className={`btn btn-primary ${styles.buyBtn}`}>Buy License</a>
          
          <button 
            className={styles.mobileMenuBtn}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Copper trace line at the bottom of the nav */}
      <div className={styles.traceLineBottom}></div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={styles.mobileNav}>
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link href="#features" onClick={() => setIsMobileMenuOpen(false)}>Features</Link>
          <Link href="/downloads" onClick={() => setIsMobileMenuOpen(false)}>Downloads</Link>
          <Link href="/pricing" onClick={() => setIsMobileMenuOpen(false)}>Pricing</Link>
          <Link href="/documentation" onClick={() => setIsMobileMenuOpen(false)}>Docs</Link>
          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          <div className={styles.mobileActions}>
            <a href="http://localhost:3000/login" className="btn btn-outline" style={{ width: '100%' }}>Login</a>
            <a href="http://localhost:3000/register" className="btn btn-primary" style={{ width: '100%' }}>Buy License</a>
          </div>
        </div>
      )}
    </header>
  );
}
