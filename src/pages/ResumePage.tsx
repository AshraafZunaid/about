import React from 'react';
import { Link } from 'react-router-dom';
import resumePdf from '@data/Ashraaf_2026.pdf';

const ResumePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#06070a] text-zinc-100 selection:bg-cyan-300 selection:text-zinc-950">
      <div className="site-shell">
        <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#06070a]/88 backdrop-blur-xl">
          <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link to="/" className="brand-button">
              <span className="brand-mark">AZ</span>
              <span className="hidden sm:inline">Ashraaf Zunaid Mohammad</span>
            </Link>
            <div className="flex items-center gap-2">
              <Link to="/" className="secondary-button compact-action">
                Portfolio
              </Link>
              <a href={resumePdf} download="Ashraaf_Zunaid_Mohammad_Resume_2026.pdf" className="command-button">
                Download Resume
              </a>
            </div>
          </nav>
        </header>

        <main className="resume-page">
          <section className="resume-hero">
            <p className="eyebrow">Resume</p>
            <h1>Ashraaf Zunaid Mohammad</h1>
            <p>
              SRE, Cloud Automation, DevOps Architecture and Azure Platform Engineering resume for 2026.
            </p>
            <div className="contact-actions">
              <a href={resumePdf} target="_blank" rel="noreferrer" className="primary-button">
                Open PDF
              </a>
              <a href={resumePdf} download="Ashraaf_Zunaid_Mohammad_Resume_2026.pdf" className="secondary-button">
                Download
              </a>
            </div>
          </section>

          <section className="pdf-shell" aria-label="Resume PDF viewer">
            <object data={resumePdf} type="application/pdf" className="pdf-frame">
              <iframe src={resumePdf} title="Ashraaf Zunaid Mohammad resume" className="pdf-frame" />
              <p>
                Your browser could not display the PDF inline. Use the download button above to view the resume.
              </p>
            </object>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ResumePage;
