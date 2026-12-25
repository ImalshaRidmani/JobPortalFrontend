export interface Job {
  id: number;
  title: string;
  category: string;
  description: string;
  requirements: string;
  location: string;
  salary: number;
  openDate: string;
  endDate: string;
  companyName: string;
  companyLogo: string | null;
}