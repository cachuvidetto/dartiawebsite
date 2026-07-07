import styles from './page.module.css';

export const metadata = {
  title: 'Impressum | Daratia Electronics',
  description: 'Legal information and company details for Daratia Electronics as required by German law (TMG §5).',
};

export default function ImpressumPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className="container">
          <h1>Impressum</h1>
          <p className={styles.subtitle}>Angaben gemäß § 5 TMG</p>
        </div>
      </section>

      <section className={`section ${styles.legalContent}`}>
        <div className="container">
          <div className={styles.legalCard}>
            <h2>Anbieter</h2>
            <p>
              Daratia Electronics<br />
              [Straße und Hausnummer]<br />
              [PLZ] [Stadt]<br />
              Deutschland
            </p>

            <h2>Kontakt</h2>
            <p>
              E-Mail: info@daratia.com<br />
              Telefon: [Telefonnummer]
            </p>

            <h2>Vertreten durch</h2>
            <p>[Name des Vertreters / Geschäftsführers]</p>

            <h2>Registereintrag</h2>
            <p>
              Handelsregister: [Amtsgericht]<br />
              Registernummer: [HRB-Nummer]
            </p>

            <h2>Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG:<br />
              [USt-IdNr.]
            </p>

            <h2>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
            <p>
              [Name]<br />
              [Adresse]
            </p>

            <h2>Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
              <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer"> https://ec.europa.eu/consumers/odr/</a>.
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>

            <h2>Haftung für Inhalte</h2>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den
              allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht
              verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen
              zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
