interface ProfilePageProps {
  name: string;
  skills: string[];
  experience: string;
  preferredType: string;
}

export function ProfilePage({ name, skills, experience, preferredType }: ProfilePageProps) {
  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">👤</div>
        <h2 className="profile-name">{name}</h2>
        <p className="profile-experience">{experience}</p>
      </div>

      <div className="profile-section">
        <h4>希望勤務形態</h4>
        <span className="type-badge">{preferredType}</span>
      </div>

      <div className="profile-section">
        <h4>スキル・経験</h4>
        <div className="profile-tags">
          {skills.map((skill) => (
            <span key={skill} className="tag">{skill}</span>
          ))}
        </div>
      </div>

      <div className="profile-section">
        <h4>アクティビティ</h4>
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-icon">👆</span>
            <span className="stat-label">スワイプ総数</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">💛</span>
            <span className="stat-label">応募済み</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🎉</span>
            <span className="stat-label">マッチ数</span>
          </div>
        </div>
      </div>
    </div>
  );
}
