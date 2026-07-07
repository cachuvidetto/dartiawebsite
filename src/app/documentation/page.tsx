import styles from './page.module.css';
import Link from 'next/link';
import { BookOpen, Cpu, Layout, FilePlus, ChevronRight } from 'lucide-react';

export const metadata = {
  title: 'Documentation | PowerFlow Studio',
  description: 'Comprehensive guide on how to get the most out of PowerFlow Studio.',
};

export default function DocumentationPage() {
  return (
    <div className={styles.docLayout}>
      {/* Sidebar Navigation */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarSticky}>
          <h3 className={styles.sidebarTitle}>Documentation</h3>
          <nav className={styles.sidebarNav}>
            <a href="#introduction" className={styles.navLink}>
              <BookOpen size={18} /> Introduction
            </a>
            <a href="#getting-started" className={styles.navLink}>
              <Cpu size={18} /> Getting Started
            </a>
            <div className={styles.navSubGroup}>
              <a href="#system-requirements" className={styles.navSubLink}>System Requirements</a>
              <a href="#installation" className={styles.navSubLink}>Installation Guide</a>
              <a href="#activation" className={styles.navSubLink}>License Activation</a>
            </div>
            <a href="#ui-overview" className={styles.navLink}>
              <Layout size={18} /> 2. User Interface Overview
            </a>
            <a href="#new-project" className={styles.navLink}>
              <FilePlus size={18} /> 3. Creating a New Project
            </a>
          </nav>
          
          <div className={styles.helpBox}>
            <h4>Need more help?</h4>
            <p>Can't find what you're looking for?</p>
            <Link href="/contact" className="btn btn-outline" style={{ width: '100%', marginTop: '1rem', padding: '0.5rem' }}>
              Contact Support
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={styles.mainContent}>
        <div className={styles.contentHeader}>
          <h1>PowerFlow Studio Documentation</h1>
          <p className={styles.lead}>A comprehensive guide on how to get the most out of PowerFlow Studio.</p>
        </div>

        <section id="introduction" className={styles.docSection}>
          <h2>Introduction</h2>
          <p>
            Welcome to <strong>PowerFlow Studio</strong>, a powerful yet intuitive software designed to simplify the process of analyzing and visualizing the power flow in electronic circuits. PowerFlow Studio provides a streamlined interface that allows users to list loads, regulators, and calculate essential parameters such as voltages and currents for every component in their circuit design.
          </p>
          <p>
            Whether you're a professional engineer or a hobbyist, PowerFlow Studio helps you optimize your designs by giving clear insights into how power is distributed and managed across your system. With its unique features and ease of use, PowerFlow Studio accelerates the circuit design process, saving you valuable time and reducing the likelihood of costly design errors.
          </p>
          <p>
            In this documentation, you'll find a comprehensive guide on how to get the most out of PowerFlow Studio. From setting up your project and adding components to calculating power metrics and exporting your results, this guide covers every aspect of the software in detail.
          </p>
          <div className={styles.highlightBox}>
            Let's get started on your journey to more efficient and accurate circuit designs with PowerFlow Studio!
          </div>
        </section>

        <section id="getting-started" className={styles.docSection}>
          <h2>Getting Started</h2>
          
          <h3 id="system-requirements">System Requirements</h3>
          
          <div className={styles.reqGrid}>
            <div className={styles.reqCard}>
              <h4>Minimum Requirements</h4>
              <ul className={styles.reqList}>
                <li><strong>OS:</strong> Windows 10 or higher</li>
                <li><strong>Processor:</strong> Dual-core 1.0 GHz or higher</li>
                <li><strong>Memory:</strong> 2 GB RAM</li>
                <li><strong>Graphics:</strong> Integrated (Intel HD 3000+)</li>
                <li><strong>Storage:</strong> 200 MB available space</li>
                <li><strong>Resolution:</strong> 1920×1080</li>
              </ul>
            </div>
            
            <div className={`${styles.reqCard} ${styles.reqCardFeatured}`}>
              <h4>Recommended Requirements</h4>
              <ul className={styles.reqList}>
                <li><strong>OS:</strong> Windows 10, macOS 10.14+, Linux (Ubuntu 18.04+)</li>
                <li><strong>Processor:</strong> Dual-core 2.0 GHz or higher</li>
                <li><strong>Memory:</strong> 4 GB RAM or more</li>
                <li><strong>Graphics:</strong> Integrated (Intel HD 4000+)</li>
                <li><strong>Storage:</strong> 500 MB available space</li>
                <li><strong>Resolution:</strong> 2650×1440 or higher</li>
              </ul>
            </div>
          </div>

          <h3 id="installation" style={{ marginTop: '2rem' }}>Installation Guide</h3>
          <p>Step-by-step instructions for installing the software on different operating systems (Windows, macOS, Linux, etc.). <em>(Content coming soon)</em></p>

          <h3 id="activation">License Activation</h3>
          <p>Instructions on how to activate the floating license or perpetual license. <em>(Content coming soon)</em></p>
        </section>

        <section id="ui-overview" className={styles.docSection}>
          <h2>2. User Interface Overview</h2>
          <div className={styles.featureList}>
            <div className={styles.featureItem}>
              <h4>Main Screen Layout</h4>
              <p>Describe the main elements of the interface (menus, toolbars, project area, status bar).</p>
            </div>
            <div className={styles.featureItem}>
              <h4>Navigation Tips</h4>
              <p>Quick tips on how to move around and interact with the interface.</p>
            </div>
            <div className={styles.featureItem}>
              <h4>Customizing the Workspace</h4>
              <p>Explain how users can adjust the layout, views, or appearance to suit their workflow.</p>
            </div>
          </div>
        </section>

        <section id="new-project" className={styles.docSection}>
          <h2>3. Creating a New Project</h2>
          <div className={styles.stepsList}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepContent}>
                <h4>Starting a New Project</h4>
                <p>Walk users through creating a new project, including defining circuits and components.</p>
              </div>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepContent}>
                <h4>Importing Existing Designs</h4>
                <p>If your software allows, explain how to import existing circuit designs.</p>
              </div>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepContent}>
                <h4>Saving and Managing Projects</h4>
                <p>Guide users on saving and loading projects, as well as organizing their work.</p>
              </div>
            </div>
          </div>
        </section>

        <div className={styles.pagination}>
          <div></div>
          <Link href="/downloads" className={styles.nextPage}>
            Next: Downloads <ChevronRight size={20} />
          </Link>
        </div>
      </main>
    </div>
  );
}
