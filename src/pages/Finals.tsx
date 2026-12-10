import { Link } from 'react-router-dom';
import { finalsGroups, getFinalsTopicsByGroup } from '../data/finals';
import './Finals.css';

export default function Finals() {
  return (
    <div className="finals-page">
      <div className="container">
        <header className="page-header">
          <span className="badge">PA 111 Finals Compartment</span>
          <h1>Finals Topics</h1>
          <p className="subtitle">
            Index of the 12 finals slide decks in <code>source-materials/finals/</code>.
            Detailed slide content lives in those local PDFs; topics below link to
            overlapping reviewer sections where they exist.
          </p>
        </header>

        <p className="finals-note">
          <strong>Scope note:</strong> the canonical reviewer still follows
          the midterms cutoff (Drucker MBO). Reviewer sections marked{' '}
          <span className="scope-badge">Possible not included in the exam</span> are the
          post-cutoff coverage most relevant to finals.
        </p>

        <div className="finals-essay-cta">
          <Link to="/finals-essay-questions" className="btn btn-primary-alt">
            Finals Essay Questions & Model Answers
          </Link>
          <span className="finals-essay-sub">14 prompts with suggested answers, one per topic plus two integrative</span>
        </div>

        {finalsGroups.map((group) => {
          const topics = getFinalsTopicsByGroup(group.id);
          if (topics.length === 0) return null;
          return (
            <section key={group.id} className="finals-group">
              <div className="finals-group-header">
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>
              <div className="finals-grid">
                {topics.map((topic) => (
                  <article key={topic.id} className="finals-card">
                    <div className="card-top">
                      <span className="division-tag">Finals {topic.num}</span>
                      <h3>{topic.title}</h3>
                    </div>
                    <p className="card-desc">{topic.syllabusMapping}</p>
                    <div className="card-meta">
                      <span>{topic.sourceFile}</span>
                    </div>
                    <div className="card-actions">
                      {topic.reviewerAnchor ? (
                        <Link
                          to={`/reviewer#${topic.reviewerAnchor}`}
                          className="card-link"
                        >
                          {topic.reviewerLabel} &rarr;
                        </Link>
                      ) : (
                        <span className="card-link-sub">Slides only — no reviewer section yet</span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        <div className="finals-back">
          <Link to="/reviewer" className="btn btn-outline">
            &larr; Back to Midterms Reviewer
          </Link>
        </div>
      </div>
    </div>
  );
}
