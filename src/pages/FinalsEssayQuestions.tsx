import { useState, useMemo, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getAllFinalsQuestions, FINALS_SOURCE_LABELS } from '@/data/finalsQuestions'
import type { FinalsEssayQuestion } from '@/data/finalsQuestions'
import './EssayQuestions.css'

/** Finals reviewer anchor per essay division (FINT integrative essays have none). */
const REVIEWER_ANCHOR: Record<string, string | null> = {
  F01: 'fr01-metaphors',
  F02: 'fr02-group-theory',
  F03: 'fr03-successful-group',
  F04: 'fr04-culture',
  F05: 'fr05-planning',
  F06: 'fr06-decision-making',
  F07: 'fr07-implementation',
  F08: 'fr08-enforcement',
  F09: 'fr09-monitoring',
  F10: 'fr10-evaluation',
  F11: 'fr11-change',
  F12: 'fr12-leadership',
  FINT: null,
}

// Answers use light Markdown emphasis (**bold**, *italic*); render it instead of showing the asterisks.
function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g).map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

function toPlainText(text: string) {
  return text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*\n]+)\*/g, '$1')
}

export default function FinalsEssayQuestions() {
  const questions = getAllFinalsQuestions()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [divisionFilter, setDivisionFilter] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState('')
  const [expanded, setExpanded] = useState<string[]>([])
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Support deep links from the finals reviewer, e.g. /finals-essay-questions#fq5
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }, [])

  const toggleExpanded = (id: string) => {
    setExpanded((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  const filtered = useMemo(() => {
    return questions.filter((q: FinalsEssayQuestion) => {
      const s = search.toLowerCase().trim()
      const matchesSearch = !s ||
        q.title.toLowerCase().includes(s) ||
        q.question.toLowerCase().includes(s) ||
        (q.theories && q.theories.some((t) => t.toLowerCase().includes(s)))
      const matchesDivision = divisionFilter ? q.divisionId === divisionFilter : true
      const matchesDifficulty = difficultyFilter ? q.difficulty === difficultyFilter : true
      return matchesSearch && matchesDivision && matchesDifficulty
    })
  }, [questions, search, divisionFilter, difficultyFilter])

  const copyText = (text: string, id: string) => {
    try {
      navigator.clipboard.writeText(text)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (e) {
      console.error(e)
    }
  }

  const resetFilters = () => {
    setSearch('')
    setDivisionFilter('')
    setDifficultyFilter('')
  }

  return (
    <div className="essay-questions-page">
      <div className="container">
        {/* Page Header */}
        <header className="page-header">
          <span className="badge">PA 111 Finals Question Bank</span>
          <h1>Finals Essay Questions & Model Suggested Answers</h1>
          <p className="subtitle">
            Situational and integrative essay prompts covering the 12 finals topics plus two integrative
            questions. Each prompt includes a complete suggested answer grounded only in your finals raw
            notes (65 pages) and the 12 finals slide decks — no midterms content.
          </p>
          <p className="scope-summary">
            <strong>Finals scope:</strong> Organizational Metaphors, Groups, Culture, Planning,
            Decision Making, Implementation, Monitoring, Evaluation, Change, and Leadership.{' '}
            Read the arranged notes in the <Link to="/finals">Finals Reviewer</Link>.
          </p>
          <div className="exam-disclaimer">
            <strong>Academic Notice:</strong> These questions and model answers are designed as comprehensive study and practice instruments.
            They do not constitute actual leaks or confirmed predictions of the professor's upcoming examination.
          </div>
        </header>

        {/* Filter and Search Bar */}
        <section className="filter-panel" aria-label="Question filters">
          <div className="filter-row">
            <div className="search-box">
              <label htmlFor="search-input" className="sr-only">Search</label>
              <input
                id="search-input"
                type="text"
                placeholder="Search prompts, theories, or authors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
              {search && (
                <button onClick={() => setSearch('')} className="clear-search-btn" title="Clear search">
                  ✕
                </button>
              )}
            </div>

            <div className="select-group">
              <select
                value={divisionFilter}
                onChange={(e) => setDivisionFilter(e.target.value)}
                className="filter-select"
                aria-label="Filter by finals topic"
              >
                <option value="">All Finals Topics</option>
                <option value="F01">Finals 1: Organizational Metaphors</option>
                <option value="F02">Finals 2: Group Theory</option>
                <option value="F03">Finals 3: Features of a Successful Group</option>
                <option value="F04">Finals 4: Organizational Culture</option>
                <option value="F05">Finals 5: Planning</option>
                <option value="F06">Finals 6: Decision Making</option>
                <option value="F07">Finals 7: Implementation</option>
                <option value="F08">Finals 8: Implementation as Enforcement</option>
                <option value="F09">Finals 9: Monitoring</option>
                <option value="F10">Finals 10: Evaluation</option>
                <option value="F11">Finals 11: Change</option>
                <option value="F12">Finals 12: Leadership</option>
                <option value="FINT">Finals Integrative</option>
              </select>

              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="filter-select"
                aria-label="Filter by question difficulty"
              >
                <option value="">All Difficulty Levels</option>
                <option value="Foundational">Foundational</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Integrative">Integrative</option>
              </select>
            </div>

            <div className="bulk-actions">
              <button
                onClick={() => setExpanded(filtered.map((q) => q.id))}
                className="btn-action"
                title="Expand all filtered answers"
              >
                Expand All
              </button>
              <button
                onClick={() => setExpanded([])}
                className="btn-action"
                title="Collapse all answers"
              >
                Collapse All
              </button>
            </div>
          </div>

          <div className="filter-status">
            <span>Showing <strong>{filtered.length}</strong> of {questions.length} questions</span>
            {(search || divisionFilter || difficultyFilter) && (
              <button onClick={resetFilters} className="reset-filter-link">
                Reset filters
              </button>
            )}
          </div>
        </section>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="empty-state-card">
            <h3>No matching essay questions found</h3>
            <p>Try adjusting your search keywords or clearing the topic/difficulty filters.</p>
            <button onClick={resetFilters} className="btn btn-primary">
              Clear All Filters
            </button>
          </div>
        )}

        {/* Question Cards List */}
        <div className="questions-list">
          {filtered.map((q) => {
            const isExpanded = expanded.includes(q.id)
            const reviewerAnchor = REVIEWER_ANCHOR[q.divisionId]
            return (
              <article key={q.id} id={q.id} className="question-card" style={{ scrollMarginTop: '1rem' }}>
                {/* Header */}
                <div className="question-card-header">
                  <div className="meta-pill-group">
                    <span className="division-pill">{q.divisionLabel || q.divisionId}</span>
                    <span className={`difficulty-pill ${q.difficulty.toLowerCase()}`}>
                      {q.difficulty}
                    </span>
                  </div>
                  <h2 className="question-title">{q.title}</h2>
                  {q.theories && q.theories.length > 0 && (
                    <div className="theories-tag-group">
                      <span className="theories-label">Core Theories:</span>
                      {q.theories.map((t, idx) => (
                        <span key={idx} className="theory-tag">{t}</span>
                      ))}
                    </div>
                  )}
                  {reviewerAnchor && (
                    <div className="theories-tag-group">
                      <span className="theories-label">Finals Reviewer:</span>
                      <Link to={`/finals#${reviewerAnchor}`} className="theory-tag">
                        Read the arranged notes &rarr;
                      </Link>
                    </div>
                  )}
                </div>

                {/* Prompt (Always Visible) */}
                <div className="prompt-container">
                  <div className="prompt-label">Exam Prompt:</div>
                  <p className="prompt-text">{q.question}</p>

                  <div className="prompt-action-bar">
                    <button
                      onClick={() => copyText(q.question, `prompt-${q.id}`)}
                      className="btn-prompt-action"
                    >
                      {copiedId === `prompt-${q.id}` ? '✓ Copied Prompt!' : '📋 Copy Prompt'}
                    </button>
                    <button
                      onClick={() => navigate('/essay', { state: { question: q.question } })}
                      className="btn-prompt-action practice-btn"
                    >
                      ✍️ Practice in Workspace
                    </button>
                    <button
                      onClick={() => toggleExpanded(q.id)}
                      className="btn-toggle-answer"
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? '▲ Hide Model Answer' : '▼ View Model Answer'}
                    </button>
                  </div>
                </div>

                {/* Suggested Answer (Collapsible) */}
                {isExpanded && (
                  <div className="model-answer-section">
                    <div className="answer-header">
                      <h3>Model Analytical Answer</h3>
                      <button
                        onClick={() => copyText(toPlainText(q.answer), `answer-${q.id}`)}
                        className="btn-copy-answer"
                      >
                        {copiedId === `answer-${q.id}` ? '✓ Copied Answer!' : '📋 Copy Complete Answer'}
                      </button>
                    </div>

                    <div className="answer-body">
                      {q.answer.split('\n\n').map((paragraph, pIdx) => (
                        <p key={pIdx}>{renderInline(paragraph)}</p>
                      ))}
                    </div>

                    {q.sources && q.sources.length > 0 && (
                      <div className="sources-footer">
                        <span className="sources-label">Source References:</span>
                        <div className="sources-tags">
                          {q.sources.map((s, sIdx) => (
                            <span key={sIdx} className="source-citation">
                              <strong>{FINALS_SOURCE_LABELS[s.key]}</strong> {s.page ? `• ${s.page}` : ''}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            )
          })}
        </div>

        {/* Bottom Banner */}
        <div className="bottom-practice-banner">
          <h3>Ready to test your analytical essay writing skills?</h3>
          <p>Transfer any prompt directly into the interactive workspace and write your draft using the 6-stage framework.</p>
          <Link to="/essay" className="btn btn-primary">
            Open Essay Practice Workspace &rarr;
          </Link>
        </div>
      </div>
    </div>
  )
}
