import { Match } from '../types';

interface MatchesListProps {
  matches: Match[];
}

export function MatchesList({ matches }: MatchesListProps) {
  if (matches.length === 0) {
    return (
      <div className="matches-empty">
        <p>💼</p>
        <p>まだマッチした求人がありません</p>
        <p className="matches-empty-sub">求人をスワイプして応募しましょう！</p>
      </div>
    );
  }

  return (
    <div className="matches-list">
      <h3 className="matches-heading">マッチした求人 ({matches.length}件)</h3>
      {matches.map((match) => (
        <div key={match.job.id} className="match-item">
          <div
            className="match-item-logo"
            style={{ background: match.job.bgColor }}
          >
            {match.job.logo}
          </div>
          <div className="match-item-info">
            <p className="match-item-title">{match.job.title}</p>
            <p className="match-item-company">{match.job.company}</p>
            <p className="match-item-salary">{match.job.salary}</p>
          </div>
          <div className="match-item-tags">
            {match.job.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="tag tag-sm">{tag}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
