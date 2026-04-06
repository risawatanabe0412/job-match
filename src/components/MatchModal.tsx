import { Job } from '../types';

interface MatchModalProps {
  job: Job;
  onClose: () => void;
  onMessage: () => void;
}

export function MatchModal({ job, onClose, onMessage }: MatchModalProps) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="match-modal" onClick={(e) => e.stopPropagation()}>
        <div className="match-fireworks">🎉</div>
        <h2 className="match-title">マッチしました！</h2>
        <p className="match-subtitle">あなたと{job.company}が互いに興味を持っています</p>

        <div className="match-logos">
          <div className="match-avatar user-avatar">👤</div>
          <div className="match-heart">💛</div>
          <div
            className="match-avatar job-avatar"
            style={{ background: job.bgColor }}
          >
            {job.logo}
          </div>
        </div>

        <p className="match-job-name">{job.title}</p>
        <p className="match-company">{job.company}</p>

        <div className="match-actions">
          <button className="btn-message" onClick={onMessage}>
            メッセージを送る
          </button>
          <button className="btn-continue" onClick={onClose}>
            続けて探す
          </button>
        </div>
      </div>
    </div>
  );
}
