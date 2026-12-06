export interface Doctor extends Record<string, any> {
  id: string;
  name: string;
  specialization?: string;
  image_url?: string;
  email?: string;
}
export interface NewsArticle extends Record<string, any> {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  doctor?: string;
  image_url?: string;
  created_at?: string;
}
export interface DoctorFilters {
  search?: string;
  country?: string;
  speciality?: string;
  gender?: string;
  limit?: number;
}
export type RecordFilters = Record<string, string>;
