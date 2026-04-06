import { useRef, useState } from 'react';
import { Job } from '../types';

interface SwipeCardProps {
  job: Job;
  onSwipe: (direction: 'left' | 'right') => void;
  isTop: boolean;
  zIndex: number;
}

export function SwipeCard({ job, onSwipe, isTop, zIndex }: SwipeCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [expanded, setExpanded] = useState(false);
  const startPos = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!isTop) return;
    setDragging(true);
    startPos.current = { x: e.clientX, y: e.clientY };
    cardRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setOffset({
      x: e.clientX - startPos.current.x,
      y: e.clientY - startPos.current.y,
    });
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (offset.x > 80) {
      onSwipe('right');
    } else if (offset.x < -80) {
      onSwipe('left');
    } else {
      setOffset({ x: 0, y: 0 });
    }
  };

  const rotation = offset.x / 20;
  const likeOpacity = Math.min(offset.x / 80, 1);
  const nopeOpacity = Math.min(-offset.x / 80, 1);

  const cardStyle: React.CSSProperties = {
    transform: `translateX(${offset.x}px) translateY(${offset.y * 0.3}px) rotate(${rotation}deg)`,
    transition: dragging ? 'none' : 'transform 0.3s ease',
    zIndex,
    cursor: isTop ? (dragging ? 'grabbing' : 'grab') : 'default',
    userSelect: 'none',
  };

  return (
    <div
      ref={cardRef}
      className="swipe-card"
      style={cardStyle}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {/* Like / Nope stamps */}
      <div className="stamp stamp-like" style={{ opacity: likeOpacity }}>
        応募！
      </div>
      <div className="stamp stamp-nope" style={{ opacity: nopeOpacity }}>
        スキップ
      </div>

      {/* Card header */}
      <div className="card-header" style={{ background: job.bgColor }}>
        <span className="card-logo">{job.logo}</span>
        <div className="card-header-info">
          <h2 className="card-title">{job.title}</h2>
          <p className="card-company">{job.company}</p>
        </div>
      </div>

      {/* Card body */}
      <div className="card-body">
        <div className="card-meta">
          <span className="meta-item">📍 {job.location}</span>
          <span className="meta-item">💰 {job.salary}</span>
          <span className="meta-item type-badge">{job.type}</span>
        </div>

        <div className="card-tags">
          {job.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        <p className="card-description">{job.description}</p>

        {expanded && (
          <div className="card-requirements">
            <h4>求める経験・スキル</h4>
            <ul>
              {job.requirements.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </div>
        )}

        <button
          className="expand-btn"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
        >
          {expanded ? '閉じる ▲' : '詳細を見る ▼'}
        </button>
      </div>
    </div>
  );
}
