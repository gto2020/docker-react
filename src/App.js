import React from 'react';
import './App.css';

const rows = [
  {
    today: 'File a ticket and wait weeks for provisioning',
    tomorrow: 'Self-service onboarding in minutes',
  },
  {
    today: 'Tribal knowledge for incident response',
    tomorrow: 'Standardized playbooks + automated alerting',
  },
  {
    today: 'No visibility into data quality or lineage',
    tomorrow: 'Automated quality checks + full traceability',
  },
  {
    today: 'Bespoke config per team',
    tomorrow: 'Golden paths and repeatable patterns',
  },
];

function App() {
  return (
    <div className="slide">
      <h1 className="slide-title">What Is FDI &amp; Why It Matters</h1>

      <p className="slide-intro">
        FDI is the <strong>operating system for SIE&apos;s data platform</strong> — a horizontal
        program spanning event streaming, database management, and data integrity that replaces
        fragmented, manual infrastructure with a unified, self-service foundation. This is a
        multiyear TSI expected to close in FY28.
      </p>

      <div className="comparison-table">
        <div className="table-header">
          <span>Today</span>
          <span className="header-spacer" />
          <span>Tomorrow with FDI</span>
        </div>

        <div className="table-body">
          {rows.map((row, i) => (
            <div key={i} className={`table-row ${i % 2 === 0 ? 'row-shaded' : ''}`}>
              <span className="cell cell-today">{row.today}</span>
              <span className="arrow" aria-hidden="true">&#8594;</span>
              <span className="cell cell-tomorrow">{row.tomorrow}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="slide-footer">
        <strong>Bottom line:</strong> FDI directly reduces toil, accelerates onboarding, and gives
        teams confidence in the data they depend on.
      </p>
    </div>
  );
}

export default App;
