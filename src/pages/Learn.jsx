import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Learn.css';
import { LANGUAGE_LESSONS } from '../data/language-lessons.js';
import {
  LANGUAGE_ACTIVITY_MODES,
  LANGUAGE_ACTIVITY_PATHWAYS,
  LANGUAGE_ACTIVITY_SCOPE_NOTE,
  LANGUAGE_ACTIVITY_SOURCES,
} from '../data/language-activities.js';
import HeritageIcon from '../components/HeritageIcon.jsx';
import { publicAssetUrl } from '../utils/public-asset.js';

const MOMENT_DETAILS = {
  greeting: { label: 'Say hello', prompt: 'Open the exchange' },
  'check-in': { label: 'Check in', prompt: 'Ask how they are' },
  reply: { label: 'Reply', prompt: 'Share how you are' },
  farewell: { label: 'Parting', prompt: 'Wish someone well' },
};

const ANSWER_ORDERS = [
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
];

function MomentIcon({ moment, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {moment === 'greeting' && (
        <>
          <path d="M8 11.5h22a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6H19l-8 6v-6.5a6 6 0 0 1-3-5.5v-5a6 6 0 0 1 6-6Z" />
          <path d="M17 20h10M17 24h6" />
          <path d="m38 7 1.3 3.1L42 11l-2.7 1-1.3 3-1.1-3-2.9-1 2.9-.9L38 7Z" />
        </>
      )}
      {moment === 'check-in' && (
        <>
          <path d="M8 11.5h22a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6H19l-8 6v-6.5a6 6 0 0 1-3-5.5v-5a6 6 0 0 1 6-6Z" />
          <path d="M22 24v-.8c0-2 3-2.1 3-4.4a3 3 0 0 0-6-.2M22 28h.01" />
        </>
      )}
      {moment === 'reply' && (
        <>
          <path d="M8 12h19a6 6 0 0 1 6 6v3a6 6 0 0 1-6 6h-7l-7 5v-5.5A6 6 0 0 1 8 21v-3a6 6 0 0 1 6-6Z" />
          <path d="m21 20-4 4 4 4M17 24h11" />
        </>
      )}
      {moment === 'farewell' && (
        <>
          <path d="M8 11.5h22a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6H19l-8 6v-6.5a6 6 0 0 1-3-5.5v-5a6 6 0 0 1 6-6Z" />
          <path d="M18 23h12M26 19l4 4-4 4" />
        </>
      )}
    </svg>
  );
}

function ArrowIcon({ external = false }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {external ? <path d="M14 4h6v6M20 4l-9 9M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 10.5c6-2 11-.8 16 2.2v25c-5-3-10-4.2-16-2.2v-25Z" />
      <path d="M40 10.5c-6-2-11-.8-16 2.2v25c5-3 10-4.2 16-2.2v-25Z" />
      <path d="M13 16c2.6-.5 5.1-.2 7.5.8M13 21c2.6-.5 5.1-.2 7.5.8M35 16c-2.6-.5-5.1-.2-7.5.8M35 21c-2.6-.5-5.1-.2-7.5.8" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function ActivitySourceLinks({ sources }) {
  if (!sources?.length) return null;
  return (
    <div className="language-lab-activity-sources">
      <span>Further context</span>
      {sources.map((source) => (
        <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer">
          {source.label} <ArrowIcon external />
        </a>
      ))}
    </div>
  );
}

function LanguageActivityStudio({ lesson, pathway }) {
  if (!pathway) return null;

  const contextSources = [...new Map(
    pathway.activities.flatMap(({ sources }) => sources).map((source) => [source.href, source]),
  ).values()];

  return (
    <section className="language-lab-activities" id="language-activities" aria-labelledby="language-lab-activities-title">
      <div className="language-lab-activities-heading">
        <div>
          <p className="eyebrow">Play · make · share · perform</p>
          <h2 id="language-lab-activities-title">Try it with {lesson.name}.</h2>
          <p>Four small ways to practise. Pick a mode.</p>
        </div>
        <a className="language-lab-activity-lesson-link" href={lesson.sourceHref} target="_blank" rel="noopener noreferrer">
          <span>Phrase cards · {lesson.sourceLabel}</span> <ArrowIcon external />
        </a>
      </div>

      <div className="language-lab-activity-grid">
        {pathway.activities.map((activity) => {
          const mode = LANGUAGE_ACTIVITY_MODES[activity.mode];
          return (
            <article className={`language-lab-activity-card mode-${activity.mode}`} key={activity.id} data-activity-mode={activity.mode}>
              <div className="language-lab-activity-art">
                <img src={publicAssetUrl(mode.image)} alt={mode.imageAlt} loading="lazy" />
                <span className="language-lab-activity-mode">
                  <HeritageIcon type={mode.icon} size={20} /> {mode.label}
                </span>
                <span className="language-lab-activity-visual-label">Illustrative visual</span>
              </div>
              <div className="language-lab-activity-card-body">
                <h3>{activity.title}</h3>
                <p className="language-lab-activity-description">{activity.cardPrompt}</p>
                <details className="language-lab-activity-details">
                  <summary>How to try it <span aria-hidden="true">+</span></summary>
                  <div className="language-lab-activity-details-content">
                    <p>{activity.description}</p>
                    <p className="language-lab-activity-source-note"><strong>Context</strong> {activity.sourceNote}</p>
                    <ActivitySourceLinks sources={activity.sources} />
                  </div>
                </details>
              </div>
            </article>
          );
        })}
      </div>

      <p className="language-lab-activity-scope"><strong>Ask before recording or sharing.</strong> Leave private or restricted knowledge out.</p>
      <details className="language-lab-activity-guidance">
        <summary>Language context &amp; community care <span aria-hidden="true">+</span></summary>
        <div className="language-lab-activity-guidance-content">
          <p><strong>{lesson.name}:</strong> {pathway.contextNote}</p>
          <p>{LANGUAGE_ACTIVITY_SCOPE_NOTE}</p>
          <ActivitySourceLinks sources={contextSources} />
          <p className="language-lab-activity-inspiration-note"><strong>DigiHeritage is activity-design inspiration only.</strong> Its repository informed the play-and-share structure, not cultural authority or copied lesson content. Its README says prototype phrases, stories and proverbs need checking by first-language speakers and community custodians.</p>
          <div className="language-lab-activity-inspiration-links">
            {[LANGUAGE_ACTIVITY_SOURCES.digiHeritage, LANGUAGE_ACTIVITY_SOURCES.digiHeritageEthics, LANGUAGE_ACTIVITY_SOURCES.digiHeritageContent].map((source) => (
              <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer">
                {source.label} <ArrowIcon external />
              </a>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}

export default function Learn() {
  const [selectedId, setSelectedId] = useState(LANGUAGE_LESSONS[0].id);
  const [activePhraseIndex, setActivePhraseIndex] = useState(0);
  const [meaningVisible, setMeaningVisible] = useState(false);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [firstTryScore, setFirstTryScore] = useState(0);
  const [practiceComplete, setPracticeComplete] = useState(false);
  const lesson = LANGUAGE_LESSONS.find(({ id }) => id === selectedId) || LANGUAGE_LESSONS[0];
  const activityPathway = LANGUAGE_ACTIVITY_PATHWAYS[lesson.id];
  const phrase = lesson.phrases[activePhraseIndex];
  const practicePhrase = lesson.phrases[practiceIndex];
  const moment = MOMENT_DETAILS[phrase.moment];
  const practiceMoment = MOMENT_DETAILS[practicePhrase.moment];
  const answerOrder = ANSWER_ORDERS[practiceIndex] || [0, 1, 2];

  const selectLesson = (id) => {
    setSelectedId(id);
    setActivePhraseIndex(0);
    setMeaningVisible(false);
    setPracticeIndex(0);
    setSelectedAnswer(null);
    setFirstTryScore(0);
    setPracticeComplete(false);
  };

  const selectPhrase = (index) => {
    setActivePhraseIndex(index);
    setMeaningVisible(false);
  };

  const chooseAnswer = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    if (index === practiceIndex) setFirstTryScore((score) => score + 1);
  };

  const advancePractice = () => {
    if (practiceIndex === lesson.phrases.length - 1) {
      setPracticeComplete(true);
      return;
    }
    setPracticeIndex((index) => index + 1);
    setSelectedAnswer(null);
  };

  const restartPractice = () => {
    setPracticeIndex(0);
    setSelectedAnswer(null);
    setFirstTryScore(0);
    setPracticeComplete(false);
  };

  const nextPhrase = () => selectPhrase((activePhraseIndex + 1) % lesson.phrases.length);

  return (
    <>
      <section className="language-lab-hero">
        <div className="container language-lab-hero-grid">
          <div className="language-lab-hero-copy">
            <p className="eyebrow eyebrow-light"><span className="language-lab-eyebrow-icon" aria-hidden="true">Aa</span> Culture Space · Learn</p>
            <h1 className="display-xl">Say hello.<br /><em>Keep learning.</em></h1>
            <p className="language-lab-hero-lead">
              Choose a language, follow three useful phrases, then match their meanings.
            </p>
            <div className="language-lab-coverage" role="img" aria-label="Five spoken-language starter lessons from South Africa’s twelve official languages">
              <div className="language-lab-coverage-dots" aria-hidden="true">
                {Array.from({ length: 12 }, (_, index) => (
                  <span key={index} className={index < LANGUAGE_LESSONS.length ? 'is-covered' : ''} />
                ))}
              </div>
              <span><strong>5 spoken-language starters</strong> from 12 official languages</span>
            </div>
            <Link className="btn btn-primary language-lab-start" to="/learn#language-lab">
              Start the lesson <ArrowIcon />
            </Link>
            <p className="language-lab-hero-credit">Source-linked starters · UNISA Open</p>
          </div>

          <figure className="language-lab-hero-visual">
            <img
              src={publicAssetUrl('/images/learn-greeting-conversation.jpg')}
              alt="Illustrative image of two women sharing a warm greeting in a neighborhood courtyard"
              fetchpriority="high"
            />
            <div className="language-lab-hero-shade" aria-hidden="true" />
            <div className="language-lab-hero-word" aria-live="polite">
              <span className="language-lab-hero-word-icon"><MomentIcon moment="greeting" /></span>
              <span className="language-lab-hero-word-label">{lesson.name} · first phrase</span>
              <strong lang={lesson.locale}>{lesson.phrases[0].text}</strong>
              <span className="language-lab-hero-word-meaning">{lesson.phrases[0].meaning}</span>
            </div>
            <figcaption>Illustrative image · an everyday greeting</figcaption>
          </figure>
        </div>
      </section>

      <section className="language-lab-section" id="language-lab">
        <div className="container">
          <header className="language-lab-section-heading">
            <div>
              <p className="eyebrow">The language lab · 3 short steps</p>
              <h2>Pick a language.<br /><em>Follow its phrase trail.</em></h2>
            </div>
            <p>Each starter is tied to an open UNISA lesson. Switch languages whenever you like.</p>
          </header>

          <div className="language-lab-choices" role="group" aria-label="Choose a starter language">
            {LANGUAGE_LESSONS.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className={`language-lab-choice ${item.id === lesson.id ? 'is-active' : ''}`}
                data-language-id={item.id}
                aria-pressed={item.id === lesson.id}
                onClick={() => selectLesson(item.id)}
              >
                <span className="language-lab-choice-mark" aria-hidden="true">{item.shortLabel}</span>
                <span className="language-lab-choice-copy">
                  <strong>{item.name}</strong>
                  <small>{String(index + 1).padStart(2, '0')} · UNISA Open</small>
                </span>
                <span className="language-lab-choice-check" aria-hidden="true">{item.id === lesson.id ? '✓' : '＋'}</span>
              </button>
            ))}
          </div>

          <div className="language-lab-course-strip">
            <span className="language-lab-course-dot" aria-hidden="true" />
            <span><strong>{lesson.name}</strong> · {lesson.courseName}</span>
            <span className="language-lab-course-count">3 phrase cards</span>
          </div>

          <div className="language-lab-workspace">
            <nav className="language-lab-rail" aria-label={`${lesson.name} phrase trail`}>
              <div className="language-lab-rail-heading">
                <span>Phrase trail</span>
                <span>01—03</span>
              </div>
              <ol>
                {lesson.phrases.map((item, index) => {
                  const itemMoment = MOMENT_DETAILS[item.moment];
                  return (
                    <li key={`${lesson.id}-${item.text}`}>
                      <button
                        type="button"
                        className={`language-lab-rail-step ${index === activePhraseIndex ? 'is-active' : ''}`}
                        data-phrase-index={index}
                        aria-pressed={index === activePhraseIndex}
                        onClick={() => selectPhrase(index)}
                      >
                        <span className="language-lab-rail-icon"><MomentIcon moment={item.moment} /></span>
                        <span className="language-lab-rail-copy">
                          <small>{itemMoment.label}</small>
                          <strong lang={lesson.locale}>{item.text}</strong>
                        </span>
                        <span className="language-lab-rail-index">0{index + 1}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <div className="language-lab-rail-note">
                <MomentIcon moment="greeting" />
                <span>Phrase choices and notes follow the linked starter lesson.</span>
              </div>
            </nav>

            <article className="language-lab-flashcard">
              <div className="language-lab-flashcard-top">
                <span><span className="language-lab-live-dot" /> Phrase {String(activePhraseIndex + 1).padStart(2, '0')} <span className="language-lab-muted">/ 03</span></span>
                <span className="language-lab-flashcard-source">Source · UNISA Open</span>
              </div>
              <div className="language-lab-flashcard-body">
                <div className={`language-lab-large-icon moment-${phrase.moment}`}>
                  <MomentIcon moment={phrase.moment} />
                </div>
                <p className="language-lab-moment-label">{moment.label} <span>·</span> {moment.prompt}</p>
                <h3 lang={lesson.locale} aria-live="polite">{phrase.text}</h3>
                <div className={`language-lab-meaning ${meaningVisible ? 'is-visible' : ''}`} aria-live="polite">
                  {meaningVisible
                    ? <span>{phrase.meaning}</span>
                    : <span className="language-lab-meaning-prompt">Think of the meaning, then reveal it.</span>}
                </div>
                <button
                  type="button"
                  className="language-lab-reveal"
                  aria-pressed={meaningVisible}
                  onClick={() => setMeaningVisible((visible) => !visible)}
                >
                  <span className="language-lab-reveal-icon" aria-hidden="true">{meaningVisible ? '−' : '?'}</span>
                  {meaningVisible ? 'Hide meaning' : 'Reveal meaning'}
                </button>
              </div>
              <div className="language-lab-flashcard-bottom">
                <button type="button" className="language-lab-previous" disabled={activePhraseIndex === 0} onClick={() => selectPhrase(activePhraseIndex - 1)}>
                  ← Previous
                </button>
                <div
                  className="language-lab-mini-progress"
                  role="progressbar"
                  aria-label="Phrase progress"
                  aria-valuemin={1}
                  aria-valuemax={lesson.phrases.length}
                  aria-valuenow={activePhraseIndex + 1}
                >
                  {lesson.phrases.map((item, index) => <span key={`${item.text}-progress`} className={index === activePhraseIndex ? 'is-active' : ''} />)}
                </div>
                <button type="button" className="language-lab-next" onClick={nextPhrase}>
                  {activePhraseIndex === lesson.phrases.length - 1 ? 'Start again' : 'Next phrase'} <ArrowIcon />
                </button>
              </div>
            </article>
          </div>

          <section className="language-lab-match" id="language-match" aria-labelledby="language-lab-match-title">
            {practiceComplete ? (
              <div className="language-lab-complete" role="status">
                <div className="language-lab-score-stamp" role="img" aria-label={`${firstTryScore} of 3 correct on the first try`}>
                  <span>{firstTryScore}<small>/3</small></span>
                </div>
                <div>
                  <p className="language-lab-match-kicker">Phrase path complete</p>
                  <h3 id="language-lab-match-title">{firstTryScore === 3 ? 'All three, first go.' : 'Your phrase trail is ready.'}</h3>
                  <p>{firstTryScore} of 3 matches on your first try. You can practise again or continue to the original lesson.</p>
                </div>
                <button type="button" className="language-lab-restart" onClick={restartPractice}>
                  <ResetIcon /> Play again
                </button>
              </div>
            ) : (
              <>
                <div className="language-lab-match-intro">
                  <p className="language-lab-match-kicker">Quick match · round {practiceIndex + 1} of {lesson.phrases.length}</p>
                  <h3 id="language-lab-match-title">Which meaning fits?</h3>
                  <p>Match the phrase to its meaning. No timer—just practice.</p>
                  <div className="language-lab-match-progress" aria-hidden="true">
                    {lesson.phrases.map((item, index) => <span key={`${item.text}-round`} className={index <= practiceIndex ? 'is-active' : ''} />)}
                  </div>
                </div>
                <div className="language-lab-match-play">
                  <div className="language-lab-match-prompt">
                    <span className={`language-lab-match-icon moment-${practicePhrase.moment}`}><MomentIcon moment={practicePhrase.moment} /></span>
                    <span>
                      <small>{practiceMoment.label}</small>
                      <strong lang={lesson.locale}>{practicePhrase.text}</strong>
                    </span>
                  </div>
                  <div className="language-lab-match-choices" role="group" aria-label={`Choose the meaning of ${practicePhrase.text}`}>
                    {answerOrder.map((phraseIndex) => {
                      const option = lesson.phrases[phraseIndex];
                      const isChosen = selectedAnswer === phraseIndex;
                      const isCorrect = phraseIndex === practiceIndex;
                      const stateClass = selectedAnswer === null
                        ? ''
                        : isChosen && isCorrect
                          ? 'is-correct'
                          : isChosen
                            ? 'is-incorrect'
                            : isCorrect
                              ? 'is-answer'
                              : '';
                      return (
                        <button
                          type="button"
                          key={`${lesson.id}-${option.text}-answer`}
                          className={`language-lab-match-choice ${stateClass}`}
                          data-phrase-index={phraseIndex}
                          aria-pressed={isChosen}
                          disabled={selectedAnswer !== null}
                          onClick={() => chooseAnswer(phraseIndex)}
                        >
                          <span className="language-lab-answer-icon"><MomentIcon moment={option.moment} /></span>
                          <span>{option.meaning}</span>
                          <span className="language-lab-answer-mark" aria-hidden="true">{isCorrect && selectedAnswer !== null ? '✓' : isChosen ? '×' : ''}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="language-lab-match-feedback" aria-live="polite">
                    {selectedAnswer === null ? (
                      <span>Select the meaning that fits this phrase.</span>
                    ) : selectedAnswer === practiceIndex ? (
                      <span className="is-correct-copy">Matched — nice work.</span>
                    ) : (
                      <span className="is-incorrect-copy">Not quite. The phrase means: {practicePhrase.meaning}</span>
                    )}
                  </div>
                  {selectedAnswer !== null && (
                    <button type="button" className="language-lab-continue" onClick={advancePractice}>
                      {practiceIndex === lesson.phrases.length - 1 ? 'See your result' : 'Next phrase'} <ArrowIcon />
                    </button>
                  )}
                </div>
              </>
            )}
          </section>

          <LanguageActivityStudio lesson={lesson} pathway={activityPathway} />

          <div className="language-lab-source-row">
            <div className="language-lab-source-card">
              <span className="language-lab-book-icon"><BookIcon /></span>
              <div>
                <p className="language-lab-source-kicker">Go deeper · original lesson</p>
                <strong>{lesson.sourceLabel}</strong>
                <span>Starter phrases link back to UNISA Open for fuller guidance.</span>
              </div>
              <a href={lesson.sourceHref} target="_blank" rel="noopener noreferrer" className="language-lab-source-link">
                Open source <ArrowIcon external />
              </a>
            </div>
            <details className="language-lab-context">
              <summary>
                <span className="language-lab-context-icon" aria-hidden="true">i</span>
                A note about context <span className="language-lab-context-toggle">+</span>
              </summary>
              <p>{lesson.note}</p>
            </details>
          </div>

          <Link to="/discover#languages" className="language-lab-all-languages">
            Explore all 12 official languages <ArrowIcon />
          </Link>
          <div className="language-lab-discover-route">
            <span className="language-lab-discover-icon"><HeritageIcon type="guide" size={28} /></span>
            <div>
              <p className="language-lab-discover-kicker">A different path · Discover</p>
              <p className="language-lab-discover-copy">Explore selected South African history, places, styles, events and cultural movements. It is a curated guide—not all African heritage or activities.</p>
            </div>
            <Link to="/discover" className="language-lab-discover-link">Open Discover <ArrowIcon /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
