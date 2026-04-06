export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'フルタイム' | 'パートタイム' | '業務委託' | 'インターン';
  tags: string[];
  description: string;
  requirements: string[];
  logo: string;
  bgColor: string;
}

export interface Match {
  job: Job;
  matchedAt: Date;
}
