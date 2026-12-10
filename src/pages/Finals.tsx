import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { finalsGroups, getFinalsTopicsByGroup } from '../data/finals';
import { finalsReviewerTopics, getFinalsEssayTitle } from '../data/finalsReviewer';
import './Finals.css';

export default function Finals() {
  // Support deep links like /finals#fr05-planning
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, []);

  const reviewerById = new Map(finalsReviewerTopics.map((t) => [t.id, t]));

  return (
    <div className="finals-page">
      <div className="container">
        <header className="page-header">
          <span className="badge">PA 111 Finals Compartment — Canonical Reviewer</span>
          <h1>Finals Reviewer</h1>
          <p className="subtitle">
            Your finals raw notes (<code>PA 111 finals_raw notes.pdf</code>, 65 pages),
            arranged topic by topic following the 12-topic finals coverage list.
            Each topic ends with its corresponding essay questions from the finals bank.
          </p>
        </header>

        <div className="finals-essay-cta">
          <Link to="/finals-essay-questions" className="btn btn-primary-alt">
            Finals Essay Questions & Model Answers
          </Link>
          <span className="finals-essay-sub">14 prompts with suggested answers, one per topic plus two integrative</span>
        </div>

        <nav className="finals-quick-jump" aria-label="Jump to a finals topic">
          <span className="quick-label">Jump to:</span>
          {finalsReviewerTopics.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="chip-btn">
              {t.num}. {t.title}
            </a>
          ))}
        </nav>

        {finalsGroups.map((group) => {
          const topics = getFinalsTopicsByGroup(group.id);
          if (topics.length === 0) return null;
          return (
            <section key={group.id} className="finals-group">
              <div className="finals-group-header">
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>
              {topics.map((topic) => {
                const reviewer = reviewerById.get(topic.reviewerId);
                if (!reviewer) return null;
                return (
                  <article key={topic.id} id={reviewer.id} className="finals-reviewer-card">
                    <div className="reviewer-card-head">
                      <span className="division-tag">Finals {reviewer.num}</span>
                      <h3>{reviewer.title}</h3>
                      <p className="reviewer-meta">
                        Raw notes {reviewer.rawPages} &bull; Slide deck: <em>{reviewer.sourceFile}</em>
                      </p>
                    </div>
                    <p className="reviewer-overview">{reviewer.overview}</p>
                    {reviewer.sections.map((section) => (
                      <div key={section.heading} className="reviewer-section">
                        <h4>{section.heading}</h4>
                        <ul>
                          {section.bullets.map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="reviewer-essays">
                      <span className="reviewer-essays-label">Corresponding essay questions:</span>
                      <div className="reviewer-essay-links">
                        {reviewer.essayIds.map((essayId) => (
                          <Link
                            key={essayId}
                            to={`/finals-essay-questions#${essayId}`}
                            className="essay-link"
                          >
                            {getFinalsEssayTitle(essayId)} &rarr;
                          </Link>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>
          );
        })}

        <div className="finals-back">
          <Link to="/reviewer" className="btn btn-outline">
            &larr; Midterms Reviewer
          </Link>{' '}
          <Link to="/finals-essay-questions" className="btn btn-primary-alt">
            Finals Essay Questions &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
