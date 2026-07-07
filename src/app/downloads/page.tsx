import { Download, Monitor, Cpu, HardDrive, MemoryStick, Shield } from 'lucide-react';
import styles from './page.module.css';

export const metadata = {
  title: 'Download PowerFlow Studio | Daratia Electronics',
  description: 'Download PowerFlow Studio for Windows. Get started with professional power flow simulation and circuit design visualization.',
};

export default function DownloadsPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className="container">
          <h1>Download <span className="text-gradient">PowerFlow Studio</span></h1>
          <p className={styles.subtitle}>Get started with the most intuitive power flow simulation tool for electronic circuit design.</p>
        </div>
      </section>

      <section className={`section ${styles.downloadSection}`}>
        <div className="container">
          <div className={styles.downloadCard}>
            <div className={styles.downloadInfo}>
              <div className={styles.versionBadge}>
                <Monitor size={18} />
                Windows Desktop Application
              </div>
              <h2>PowerFlow Studio v2.0</h2>
              <p>Full-featured power flow simulation software for Windows. Design, simulate, and analyze power distribution in your electronic circuits.</p>
              
              <div className={styles.downloadActions}>
                <a href="#" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                  <Download size={20} /> Download for Windows
                </a>
                <span className={styles.fileSize}>~85 MB • Windows 10/11</span>
              </div>

              <div className={styles.checksumNote}>
                <Shield size={14} />
                <span>Digitally signed installer. Verified and safe to install.</span>
              </div>
            </div>

            <div className={styles.requirements}>
              <h3>System Requirements</h3>
              <ul>
                <li>
                  <Cpu size={16} />
                  <div>
                    <strong>Processor</strong>
                    <span>Intel Core i3 / AMD Ryzen 3 or higher</span>
                  </div>
                </li>
                <li>
                  <MemoryStick size={16} />
                  <div>
                    <strong>Memory</strong>
                    <span>4 GB RAM minimum (8 GB recommended)</span>
                  </div>
                </li>
                <li>
                  <HardDrive size={16} />
                  <div>
                    <strong>Storage</strong>
                    <span>500 MB available disk space</span>
                  </div>
                </li>
                <li>
                  <Monitor size={16} />
                  <div>
                    <strong>Display</strong>
                    <span>1280×720 resolution or higher</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.stepsSection}`}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Installation <span className="text-gradient">Steps</span></h2>
          <div className={styles.installSteps}>
            <div className={styles.installStep}>
              <div className={styles.installStepNum}>1</div>
              <h3>Download</h3>
              <p>Click the download button above to get the installer file.</p>
            </div>
            <div className={styles.installStep}>
              <div className={styles.installStepNum}>2</div>
              <h3>Install</h3>
              <p>Run the installer and follow the on-screen instructions.</p>
            </div>
            <div className={styles.installStep}>
              <div className={styles.installStepNum}>3</div>
              <h3>Activate</h3>
              <p>Purchase a license from our portal. You will receive a license file and activation code via email.</p>
            </div>
            <div className={styles.installStep}>
              <div className={styles.installStepNum}>4</div>
              <h3>Design</h3>
              <p>Open PowerFlow Studio, apply your license, and start building your power tree!</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
