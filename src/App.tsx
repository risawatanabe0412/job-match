import { useState } from 'react';
import { SwipeCard } from './components/SwipeCard';
import { MatchModal } from './components/MatchModal';
import { MatchesList } from './components/MatchesList';
import { ProfilePage } from './components/ProfilePage';
import { jobs } from './data/jobs';
import { Match } from './types';
import './App.css';

type Tab = 'swipe' | 'matches' | 'profile';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState<Match[]>([]);
  const [showMatch, setShowMatch] = useState<Match | null>(null);
  const [tab, setTab] = useState<Tab>('swipe');
  const [swipedRight, setSwipedRight] = useState(0);
  const [swipedLeft, setSwipedLeft] = useState(0);

  const visibleJobs = jobs.slice(currentIndex, currentIndex + 3);
  const currentJob = jobs[currentIndex];
  const isDone = currentIndex >= jobs.length;

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right') {
      const newMatch: Match = { job: currentJob, matchedAt: new Date() };
      setMatches((prev) => [...prev, newMatch]);
      setShowMatch(newMatch);
      setSwipedRight((n) => n + 1);
    } else {
      setSwipedLeft((n) => n + 1);
    }
    setCurrentIndex((i) => i + 1);
  };

  const handleButtonSwipe = (dir: 'left' | 'right') => {
    if (!isDone) handleSwipe(dir);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-logo">
          <span>💼</span>
          <span className="header-title">JobMatch</span>
        </div>
        {matches.length > 0 && (
          <span className="header-badge">{matches.length}</span>
        )}
      </header>

      {/* Main Content */}
      <main className="app-main">
        {tab === 'swipe' && (
          <div className="swipe-view">
            {isDone ? (
              <div className="done-card">
                <p className="done-icon">🎊</p>
                <h3>全部チェックしました！</h3>
                <p>応募した求人: {swipedRight}件</p>
                <p>スキップした求人: {swipedLeft}件</p>
                <button
                  className="btn-restart"
                  onClick={() => {
                    setCurrentIndex(0);
                    setSwipedRight(0);
                    setSwipedLeft(0);
                  }}
                >
                  もう一度見る
                </button>
              </div>
            ) : (
              <>
                <div className="card-stack">
                  {visibleJobs
                    .slice()
                    .reverse()
                    .map((job, reversedIdx) => {
                      const idx = visibleJobs.length - 1 - reversedIdx;
                      const isTop = idx === 0;
                      return (
                        <SwipeCard
                          key={job.id}
                          job={job}
                          onSwipe={handleSwipe}
                          isTop={isTop}
                          zIndex={idx + 1}
                        />
                      );
                    })}
                </div>

                {/* Action Buttons */}
                <div className="action-buttons">
                  <button
                    className="btn-action btn-nope"
                    onClick={() => handleButtonSwipe('left')}
                    title="スキップ"
                  >
                    ✕
                  </button>
                  <button
                    className="btn-action btn-like"
                    onClick={() => handleButtonSwipe('right')}
                    title="応募"
                  >
                    ♥
                  </button>
                </div>

                <p className="swipe-hint">
                  残り {jobs.length - currentIndex} 件 ／ 右スワイプで応募、左でスキップ
                </p>
              </>
            )}
          </div>
        )}

        {tab === 'matches' && <MatchesList matches={matches} />}

        {tab === 'profile' && (
          <ProfilePage
            name="山田 太郎"
            skills={['React', 'TypeScript', 'Node.js', 'SQL', 'Git']}
            experience="エンジニア歴 3年"
            preferredType="フルタイム"
          />
        )}
      </main>

      {/* Bottom Nav */}
      <nav className="bottom-nav">
        <button
          className={`nav-btn ${tab === 'swipe' ? 'active' : ''}`}
          onClick={() => setTab('swipe')}
        >
          <span>🔍</span>
          <span>探す</span>
        </button>
        <button
          className={`nav-btn ${tab === 'matches' ? 'active' : ''}`}
          onClick={() => setTab('matches')}
        >
          <span className="nav-icon-wrap">
            💛
            {matches.length > 0 && (
              <span className="nav-badge">{matches.length}</span>
            )}
          </span>
          <span>マッチ</span>
        </button>
        <button
          className={`nav-btn ${tab === 'profile' ? 'active' : ''}`}
          onClick={() => setTab('profile')}
        >
          <span>👤</span>
          <span>プロフィール</span>
        </button>
      </nav>

      {/* Match Modal */}
      {showMatch && (
        <MatchModal
          job={showMatch.job}
          onClose={() => setShowMatch(null)}
          onMessage={() => {
            setShowMatch(null);
            setTab('matches');
          }}
        />
      )}
    </div>
  );
}
