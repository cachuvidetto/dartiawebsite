'use client';
import Link from 'next/link';
import { Download, ArrowRight, Zap, Layers, Activity, BarChart3, Shield, Monitor } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      {/* ========== HERO SECTION ========== */}
      <section className={styles.hero}>
        {/* Animated PCB Traces Background */}
        <div className={styles.pcbBackground}>
          {/* Horizontal copper traces */}
          <div className={`${styles.trace} ${styles.traceH1}`}><div className={styles.currentDot}></div></div>
          <div className={`${styles.trace} ${styles.traceH2}`}><div className={styles.currentDot} style={{ animationDelay: '1.5s' }}></div></div>
          <div className={`${styles.trace} ${styles.traceH3}`}><div className={styles.currentDot} style={{ animationDelay: '0.8s' }}></div></div>
          <div className={`${styles.trace} ${styles.traceH4}`}><div className={styles.currentDot} style={{ animationDelay: '2.2s' }}></div></div>
          <div className={`${styles.trace} ${styles.traceH5}`}><div className={styles.currentDot} style={{ animationDelay: '3.1s' }}></div></div>

          {/* Vertical copper traces */}
          <div className={`${styles.trace} ${styles.traceV1}`}><div className={styles.currentDotV} style={{ animationDelay: '0.5s' }}></div></div>
          <div className={`${styles.trace} ${styles.traceV2}`}><div className={styles.currentDotV} style={{ animationDelay: '2s' }}></div></div>
          <div className={`${styles.trace} ${styles.traceV3}`}><div className={styles.currentDotV} style={{ animationDelay: '1.2s' }}></div></div>
          <div className={`${styles.trace} ${styles.traceV4}`}><div className={styles.currentDotV} style={{ animationDelay: '2.8s' }}></div></div>

          {/* Solder pads at intersections */}
          <div className={`${styles.solderPad} ${styles.pad1}`}></div>
          <div className={`${styles.solderPad} ${styles.pad2}`}></div>
          <div className={`${styles.solderPad} ${styles.pad3}`}></div>
          <div className={`${styles.solderPad} ${styles.pad4}`}></div>
          <div className={`${styles.solderPad} ${styles.pad5}`}></div>
          <div className={`${styles.solderPad} ${styles.pad6}`}></div>
          <div className={`${styles.solderPad} ${styles.pad7}`}></div>
          <div className={`${styles.solderPad} ${styles.pad8}`}></div>

          {/* IC Chip decorative elements */}
          <div className={`${styles.icChip} ${styles.chip1}`}>
            <span>MCU</span>
          </div>
          <div className={`${styles.icChip} ${styles.chip2}`}>
            <span>REG</span>
          </div>
        </div>

        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <div className={styles.badge}>
                <Zap size={14} />
                Next Generation Power Simulation
              </div>
              <h1>
                Accelerate Your Circuit Design With{' '}
                <span className="text-gradient">PowerFlow Studio</span>
              </h1>
              <p className={styles.heroSubtitle}>
                Build and visualize the power concepts of your next electronic project effortlessly. 
                In just moments, understand how voltage and current are distributed throughout your project.
              </p>
              <div className={styles.heroActions}>
                <Link href="/downloads" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                  <Download size={20} /> Download Now
                </Link>
                <Link href="#features" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                  Explore Features
                </Link>
              </div>

              {/* Stats Row */}
              <div className={styles.statsRow}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>10x</span>
                  <span className={styles.statLabel}>Faster Design</span>
                </div>
                <div className={styles.statDivider}></div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>100%</span>
                  <span className={styles.statLabel}>Accurate Flow</span>
                </div>
                <div className={styles.statDivider}></div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>Zero</span>
                  <span className={styles.statLabel}>Guesswork</span>
                </div>
              </div>
            </div>
            
            {/* Right side - Animated Circuit Visualization */}
            <div className={styles.heroVisual}>
              <div className={styles.circuitBoard}>
                {/* Animated Power Tree */}
                <div className={styles.powerTree}>
                  {/* Source */}
                  <div className={styles.ptSource}>
                    <div className={styles.ptChip}>
                      <span className={styles.ptChipLabel}>VIN</span>
                      <span className={styles.ptChipValue}>12V</span>
                    </div>
                  </div>

                  {/* Animated trace from source */}
                  <div className={styles.ptTraceMain}>
                    <div className={styles.ptCurrentFlow}></div>
                  </div>

                  {/* Junction */}
                  <div className={styles.ptJunction}></div>

                  {/* Branch 1 */}
                  <div className={styles.ptBranch1}>
                    <div className={styles.ptTraceBranch}>
                      <div className={styles.ptCurrentFlow} style={{ animationDelay: '0.5s' }}></div>
                    </div>
                    <div className={styles.ptChip} style={{ borderColor: '#4caf50' }}>
                      <span className={styles.ptChipLabel}>Buck</span>
                      <span className={styles.ptChipValue}>5V0</span>
                    </div>
                    <div className={styles.ptTraceBranch}>
                      <div className={styles.ptCurrentFlow} style={{ animationDelay: '1s' }}></div>
                    </div>
                    <div className={styles.ptChip} style={{ borderColor: '#4fc3f7' }}>
                      <span className={styles.ptChipLabel}>MCU</span>
                      <span className={styles.ptChipValue}>200mA</span>
                    </div>
                  </div>

                  {/* Branch 2 */}
                  <div className={styles.ptBranch2}>
                    <div className={styles.ptTraceBranch}>
                      <div className={styles.ptCurrentFlow} style={{ animationDelay: '0.8s' }}></div>
                    </div>
                    <div className={styles.ptChip} style={{ borderColor: '#ff9800' }}>
                      <span className={styles.ptChipLabel}>LDO</span>
                      <span className={styles.ptChipValue}>3V3</span>
                    </div>
                    <div className={styles.ptTraceBranch}>
                      <div className={styles.ptCurrentFlow} style={{ animationDelay: '1.3s' }}></div>
                    </div>
                    <div className={styles.ptChip} style={{ borderColor: '#e53935' }}>
                      <span className={styles.ptChipLabel}>LED</span>
                      <span className={styles.ptChipValue}>50mA</span>
                    </div>
                  </div>
                </div>

                {/* Power meter overlay */}
                <div className={styles.powerMeter}>
                  <div className={styles.powerMeterBar}>
                    <div className={styles.powerMeterFill}></div>
                  </div>
                  <span>Total: 1.25W</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURES SECTION ========== */}
      <section id="features" className={`section ${styles.featuresSection}`}>
        {/* Decorative trace separator */}
        <div className={styles.traceSeparator}>
          <div className={styles.traceSepLine}></div>
          <div className={styles.traceSepPad}></div>
          <div className={styles.traceSepLine}></div>
        </div>

        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Comprehensive <span className="text-gradient">Visualization</span></h2>
            <p>PowerFlow Studio provides you with the tools to make fast, informed decisions while working on even the most complex circuits.</p>
          </div>

          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><Zap size={28} /></div>
              <h3>Instant Power Flow</h3>
              <p>No more guesswork. Instantly see how voltage and current distribute across all components in your design.</p>
              <div className={styles.featureTrace}></div>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><Layers size={28} /></div>
              <h3>Hierarchical Design</h3>
              <p>Organize complex projects into manageable blocks. Zoom in and out of nested subsystems effortlessly.</p>
              <div className={styles.featureTrace}></div>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><Activity size={28} /></div>
              <h3>Real-time Simulation</h3>
              <p>Change a component value and immediately see the impact on power dissipation and voltage levels.</p>
              <div className={styles.featureTrace}></div>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><BarChart3 size={28} /></div>
              <h3>Detailed Reports</h3>
              <p>Export comprehensive power analysis reports. Share results with your team in professional formats.</p>
              <div className={styles.featureTrace}></div>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><Shield size={28} /></div>
              <h3>Design Validation</h3>
              <p>Catch design errors before they become costly. Validate voltage rails and current limits automatically.</p>
              <div className={styles.featureTrace}></div>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><Monitor size={28} /></div>
              <h3>Intuitive Interface</h3>
              <p>A clean, powerful interface inspired by professional EDA tools. Start designing in minutes, not hours.</p>
              <div className={styles.featureTrace}></div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== VIDEO / DEMO SECTION ========== */}
      <section className={`section ${styles.videoSection}`}>
        <div className="container">
          <div className={styles.videoGrid}>
            <div className={styles.videoContent}>
              <h2>See PowerFlow Studio <span className="text-gradient">in Action</span></h2>
              <p>
                Similar to professional EDA tools like OrCAD and Eagle, PowerFlow Studio specializes in measuring current 
                and power flow through your circuits, providing accurate output simulation. Watch how easy it is to set up 
                a complete power tree and analyze your design.
              </p>
              <ul className={styles.checkList}>
                <li><span className={styles.checkMark}>⚡</span> List loads, regulators, and all components</li>
                <li><span className={styles.checkMark}>⚡</span> Calculate voltages and currents automatically</li>
                <li><span className={styles.checkMark}>⚡</span> Visualize power distribution in real-time</li>
                <li><span className={styles.checkMark}>⚡</span> Export professional reports</li>
              </ul>
              <Link href="/downloads" className="btn btn-outline" style={{ marginTop: '1.5rem' }}>
                Try it yourself <ArrowRight size={18} />
              </Link>
            </div>
            <div className={styles.videoWrapper}>
              <div className={styles.videoPlaceholder}>
                <div className={styles.playButton}></div>
                <span>Watch Demo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className={`section ${styles.howItWorks}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>How It <span className="text-gradient">Works</span></h2>
            <p>From download to power analysis in three simple steps.</p>
          </div>

          <div className={styles.stepsGrid}>
            <div className={styles.stepCard}>
              <div className={styles.stepNum}>01</div>
              <h3>Download &amp; Install</h3>
              <p>Get PowerFlow Studio for Windows. A lightweight application that&apos;s ready to use in minutes.</p>
            </div>
            <div className={styles.stepConnector}>
              <div className={styles.stepConnectorLine}>
                <div className={styles.stepConnectorCurrent}></div>
              </div>
            </div>
            <div className={styles.stepCard}>
              <div className={styles.stepNum}>02</div>
              <h3>Activate License</h3>
              <p>Receive your license file and activation code via email. Simply apply them to unlock full functionality.</p>
            </div>
            <div className={styles.stepConnector}>
              <div className={styles.stepConnectorLine}>
                <div className={styles.stepConnectorCurrent}></div>
              </div>
            </div>
            <div className={styles.stepCard}>
              <div className={styles.stepNum}>03</div>
              <h3>Design &amp; Simulate</h3>
              <p>Build your power tree, add components, and watch the simulation come alive with real-time power flow data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA SECTION ========== */}
      <section className={`section ${styles.ctaSection}`}>
        <div className="container" style={{ textAlign: 'center' }}>
          {/* Decorative traces around CTA */}
          <div className={styles.ctaDecor}>
            <div className={styles.ctaTraceLeft}></div>
            <div className={styles.ctaContent}>
              <h2>Ready to revolutionize your circuit design?</h2>
              <p>Join hardware engineers who are already saving hours of calculation time with PowerFlow Studio.</p>
              <div className={styles.ctaActions}>
                <Link href="/downloads" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                  <Download size={20} /> Download Free Trial
                </Link>
                <Link href="/pricing" className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                  View Pricing
                </Link>
              </div>
            </div>
            <div className={styles.ctaTraceRight}></div>
          </div>
        </div>
      </section>
    </>
  );
}
