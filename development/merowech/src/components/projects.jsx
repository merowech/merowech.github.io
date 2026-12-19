import React from 'react';

const PROJECTS = [
  {
    title: 'Merowech Solutions',
    role: 'Applied AI Engineering & Forward-Deployed Consulting',
    description:
      'Embedded AI and data science consulting, partnering directly with engineering and domain teams from rapid prototypes and technical workshops to production ML pipelines and APIs.',
    links: [
      { label: 'merowech-solutions.de', url: 'https://merowech-solutions.de/' },
      {
        label: 'github.com/merowech-solutions',
        url: 'https://github.com/merowech-solutions/merowech-solutions.github.io'
      }
    ]
  },
  {
    id: 'open-source-merowech',
    title: (
      <>
        Open-Source Research &amp; Code (
        <a href="https://github.com/merowech" target="_blank" rel="noopener noreferrer">
          @merowech
        </a>
        )
      </>
    ),
    role: 'PyPI Package (CFTS) & Personal GitHub Repositories',
    description: (
      <>
        Maintainer of the modular{' '}
        <a
          href="https://github.com/visual-xai-for-time-series/counterfactual-explanations-for-time-series"
          target="_blank"
          rel="noopener noreferrer"
        >
          counterfactuals-for-time-series (CFTS)
        </a>{' '}
        PyTorch /{' '}
        <a
          href="https://pypi.org/project/counterfactuals-for-time-series/"
          target="_blank"
          rel="noopener noreferrer"
        >
          PyPI
        </a>{' '}
        library with unified APIs and benchmarks, alongside implementations for{' '}
        <a
          href="https://github.com/merowech/exploring-clip-robustness-against-paraphrases"
          target="_blank"
          rel="noopener noreferrer"
        >
          VLM robustness (PRSM / CLIP)
        </a>
        ,{' '}
        <a
          href="https://patrick-knab.github.io/whats-in-the-bottle/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Concept Bottleneck Models
        </a>
        ,{' '}
        <a
          href="https://github.com/dbvis-ukon/ts-mule/"
          target="_blank"
          rel="noopener noreferrer"
        >
          TS-MULE
        </a>
        ,{' '}
        <a
          href="https://github.com/explainable-ecg-learning"
          target="_blank"
          rel="noopener noreferrer"
        >
          explainable ECG data
        </a>
        , and{' '}
        <a
          href="https://github.com/visual-xai-for-time-series/visual-explanations-on-time-series"
          target="_blank"
          rel="noopener noreferrer"
        >
          visual analytics
        </a>
        .
      </>
    ),
    links: [
      {
        label: 'CFTS (GitHub)',
        url: 'https://github.com/visual-xai-for-time-series/counterfactual-explanations-for-time-series'
      },
      {
        label: 'CFTS (PyPI)',
        url: 'https://pypi.org/project/counterfactuals-for-time-series/'
      },
      { label: 'github.com/merowech', url: 'https://github.com/merowech' }
    ]
  },
  {
    title: 'VIKING & DIN SPEC 91517',
    role: '€3M+ R&D Consortium & Technical Standardization',
    description:
      'Coordinated 10+ partners (incl. BSI, BKA, LKA NRW, Fraunhofer IDMT) on trustworthy AI and co-authored DIN SPEC 91517:2025-05 defining technical, ethical, and legal requirements for trustworthy AI methods.',
    links: [
      {
        label: 'DIN Project',
        url: 'https://www.din.de/en/innovation-and-research/research-projects/research-projects-digitalization-and-ai/viking'
      },
      {
        label: 'Project Brief (PDF)',
        url: 'https://www.sifo.de/sifo/shareddocs/Downloads/files/projektumriss_viking.pdf?__blob=publicationFile&v=4'
      },
      {
        label: 'Talk Slides (PDF)',
        url: 'https://www.sifo.de/sifo/shareddocs/Downloads/ppts-EuropKongr-2023/Hr._Schlegel_VIKING.pdf?__blob=publicationFile&v=2'
      },
      {
        label: 'DIN SPEC 91517',
        url: 'https://www.dinmedia.de/de/technische-regel/din-spec-91517/390603276'
      }
    ]
  },
  {
    title: 'Visual Explainable AI for Time Series',
    role: 'Ph.D. Dissertation, Open-Source Organization & Interactive Demos',
    description:
      'Ph.D. dissertation on attributions and counterfactuals for deep time-series models, paired with an open-source research organization hosting interactive web demonstrators for dense-pixel attributions (DAVOTS) and counterfactuals (ICFTS).',
    links: [
      {
        label: 'Dissertation (KOPS)',
        url: 'https://kops.uni-konstanz.de/entities/publication/4e108aaf-2cf9-4cfb-bc98-2730b512880b'
      },
      {
        label: 'github.com/visual-xai-for-time-series',
        url: 'https://github.com/visual-xai-for-time-series'
      },
      { label: 'time-series-xai.dbvis.de', url: 'https://time-series-xai.dbvis.de/' }
    ]
  }
];

export function Projects() {
  return (
    <section id="projects" className="cv-section" tabIndex={-1}>
      <h2 className="cv-heading">
        <span>Projects &amp; Consulting</span>
      </h2>

      <div className="entry-list">
        {PROJECTS.map((proj) => (
          <article key={proj.id || proj.title} className="cv-entry cv-entry-compact">
            <div className="entry-row-top">
              <h3 className="entry-org">{proj.title}</h3>
              <span className="entry-inline-links">
                {proj.links.map((lnk, idx) => (
                  <React.Fragment key={lnk.url}>
                    {idx > 0 && <span aria-hidden="true"> · </span>}
                    <a href={lnk.url} target="_blank" rel="noopener noreferrer">
                      {lnk.label}
                    </a>
                  </React.Fragment>
                ))}
              </span>
            </div>
            <div className="entry-row-sub">
              <span className="entry-role">{proj.role}</span>
            </div>
            <p className="entry-compact-desc">{proj.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
