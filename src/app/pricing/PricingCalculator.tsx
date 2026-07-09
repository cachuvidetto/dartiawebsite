'use client';

import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import styles from './PricingCalculator.module.css';

// Mathematical formulas for pricing
const getLicensePrice = (seats: number): number => {
  if (seats <= 1) return 590;
  if (seats <= 3) return 590 + (seats - 1) * 450;
  return 1490 + (seats - 3) * 350;
};

const getUpdatesPrice = (seats: number, ext: 'none' | '1year' | '2years'): number => {
  const s = Math.max(1, seats);
  if (ext === '1year') {
    return 99 + (s - 1) * 60;
  }
  if (ext === '2years') {
    return 179 + (s - 1) * 105;
  }
  return 0;
};

export default function PricingCalculator() {
  const [seats, setSeats] = useState(1);
  const [updateExtension, setUpdateExtension] = useState<'none' | '1year' | '2years'>('none');

  const licPrice = getLicensePrice(seats);
  const updPrice = getUpdatesPrice(seats, updateExtension);
  const totalPrice = licPrice + updPrice;

  // Determine current plan label
  let planLabel = 'Single User';
  let planDesc = '1 Seat License';
  if (seats >= 2 && seats <= 4) {
    planLabel = 'Team';
    planDesc = '2–4 Seats License';
  } else if (seats >= 5) {
    planLabel = 'Company';
    planDesc = '5+ Seats License';
  }

  return (
    <div className={styles.calculatorCard}>
      <div className={styles.calcHeader}>
        <h3 className={styles.calcTitle}>Interactive <span className="text-gradient">Price Calculator</span></h3>
        <p className={styles.calcSubtitle}>Estimate the official license cost instantly based on your required seats.</p>
      </div>

      <div className={styles.calcBody}>
        {/* Left column: Inputs */}
        <div className={styles.calcInputs}>
          <div className={styles.inputGroup}>
            <div className={styles.inputLabelRow}>
              <label htmlFor="seats-range" className={styles.inputLabel}>Number of Seats</label>
              <input
                type="number"
                id="seats-number"
                min="1"
                max="100"
                value={seats}
                onChange={(e) => setSeats(Math.max(1, parseInt(e.target.value) || 1))}
                className={styles.seatsNumberInput}
              />
            </div>
            
            <input
              type="range"
              id="seats-range"
              min="1"
              max="50"
              value={seats > 50 ? 50 : seats}
              onChange={(e) => setSeats(parseInt(e.target.value))}
              className={styles.seatsSlider}
            />
            
            <div className={styles.sliderTicks}>
              <span>1 Seat</span>
              <span>10</span>
              <span>20</span>
              <span>30</span>
              <span>40</span>
              <span>50+ Seats</span>
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>Updates Support Extension</label>
            <div className={styles.radioGrid}>
              <div 
                className={`${styles.radioCard} ${updateExtension === 'none' ? styles.activeRadio : ''}`}
                onClick={() => setUpdateExtension('none')}
              >
                <div className={styles.radioIndicator}></div>
                <div className={styles.radioContent}>
                  <span className={styles.radioLabel}>Included Updates</span>
                  <span className={styles.radioDesc}>Standard updates support</span>
                </div>
                <span className={styles.radioPrice}>+ 0 €</span>
              </div>

              <div 
                className={`${styles.radioCard} ${updateExtension === '1year' ? styles.activeRadio : ''}`}
                onClick={() => setUpdateExtension('1year')}
              >
                <div className={styles.radioIndicator}></div>
                <div className={styles.radioContent}>
                  <span className={styles.radioLabel}>+1 Year Updates</span>
                  <span className={styles.radioDesc}>Extend support for 12 months</span>
                </div>
                <span className={styles.radioPrice}>+ {getUpdatesPrice(seats, '1year')} €</span>
              </div>

              <div 
                className={`${styles.radioCard} ${updateExtension === '2years' ? styles.activeRadio : ''}`}
                onClick={() => setUpdateExtension('2years')}
              >
                <div className={styles.radioIndicator}></div>
                <div className={styles.radioContent}>
                  <span className={styles.radioLabel}>+2 Years Updates</span>
                  <span className={styles.radioDesc}>Extend support for 24 months</span>
                </div>
                <span className={styles.radioPrice}>+ {getUpdatesPrice(seats, '2years')} €</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Price Breakdown */}
        <div className={styles.calcSummary}>
          <div className={styles.summaryBadge}>{planLabel} Plan</div>
          <p className={styles.summaryDesc}>{planDesc} selected</p>
          
          <div className={styles.breakdownList}>
            <div className={styles.breakdownRow}>
              <span>Permanent License</span>
              <span>{licPrice.toLocaleString()} €</span>
            </div>
            <div className={styles.breakdownRow}>
              <span>Updates Extension</span>
              <span>{updPrice === 0 ? 'Included' : `${updPrice.toLocaleString()} €`}</span>
            </div>
            
            <div className={styles.summaryDivider}></div>
            
            <div className={styles.totalRow}>
              <span>Total Cost</span>
              <div className={styles.totalAmount}>
                <span className={styles.totalVal}>{totalPrice.toLocaleString()}</span>
                <span className={styles.totalCurrency}>€</span>
              </div>
            </div>
          </div>

          <a href="http://localhost:3000/register" className={`btn btn-primary ${styles.calcCta}`}>
            Get Licenses <ArrowRight size={18} />
          </a>
          <p className={styles.taxNote}>* Final pricing with volume discounts shown after login during order checkout.</p>
        </div>
      </div>
    </div>
  );
}
