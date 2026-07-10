export type JobType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
export type ExperienceLevel = 'Entry Level' | 'Mid Level' | 'Senior Level' | 'Executive';
export type JobStatus = 'Saved' | 'Applied' | 'Interview' | 'Rejected' | 'Offer';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: JobType;
  experience: ExperienceLevel;
  salary: string;
  description: string;
  postedAt: string;
  logoUrl: string;
  tags: string[];
}

export interface ApplicationState {
  jobId: string;
  status: JobStatus;
  appliedAt: string;
}

export interface FilterState {
  search: string;
  location: string;
  type: string;
  experience: string;
}
