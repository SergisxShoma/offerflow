export const applicationStatuses = ["Applied", "Interview", "Offer", "Rejected"] as const;

export type ApplicationStatus = (typeof applicationStatuses)[number];

export type Application = {
  id: string;
  company: string;
  position: string;
  status: ApplicationStatus;
  salary: string;
  location: string;
  appliedAt: string;
  contactName: string;
  notes: string;
};

export type ApplicationFilters = {
  search: string;
  status: typeof allStatusLabel | ApplicationStatus;
  page: number;
  pageSize: number;
};

export type ApplicationListResult = {
  items: Application[];
  total: number;
  totalPages: number;
  stats: Record<ApplicationStatus, number>;
};

export const statusLabels: Record<ApplicationStatus, string> = {
  Applied: "Отклик",
  Interview: "Собеседование",
  Offer: "Оффер",
  Rejected: "Отказ",
};

export const allStatusLabel = "Все";
