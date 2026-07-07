'use client';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import styles from './page.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: connect to backend
    setSubmitted(true);
  };

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className="container">
          <h1>Get in <span className="text-gradient">Touch</span></h1>
          <p className={styles.subtitle}>Have questions about PowerFlow Studio? We are here to help.</p>
        </div>
      </section>

      <section className={`section ${styles.contactSection}`}>
        <div className="container">
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <h2>Contact Information</h2>
              <p>Reach out to us for sales inquiries, technical support, or partnership opportunities.</p>

              <div className={styles.infoCards}>
                <div className={styles.infoCard}>
                  <Mail size={20} />
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:info@daratia.com">info@daratia.com</a>
                  </div>
                </div>
                <div className={styles.infoCard}>
                  <MapPin size={20} />
                  <div>
                    <strong>Address</strong>
                    <span>Daratia Electronics<br />Germany</span>
                  </div>
                </div>
                <div className={styles.infoCard}>
                  <Phone size={20} />
                  <div>
                    <strong>Phone</strong>
                    <span>Available upon request</span>
                  </div>
                </div>
              </div>

              <div className={styles.responseNote}>
                <p>⚡ We typically respond within 24 hours on business days.</p>
              </div>
            </div>

            <div className={styles.formWrapper}>
              {submitted ? (
                <div className={styles.successMsg}>
                  <div className={styles.successIcon}>✓</div>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. We will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-name">Full Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Your name"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      placeholder="How can we help?"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us more..."
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.9rem', fontSize: '1rem' }}>
                    <Send size={18} /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
