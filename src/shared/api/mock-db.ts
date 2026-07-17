import { Application, ApplicationStatus } from "../types/application";
import { readStorage, writeStorage } from "../lib/storage";

const APPLICATIONS_KEY = "offerflow.applications";
const SESSION_KEY = "offerflow.session";

const seedApplications: Application[] = [
  {
    id: "app-1",
    company: "Tinkoff",
    position: "Frontend Developer",
    status: "Interview",
    salary: "220 000 RUB",
    location: "Remote",
    appliedAt: "2026-07-02",
    contactName: "Anna Petrova",
    notes: "Need to prepare architecture stories and React Query examples.",
  },
  {
    id: "app-2",
    company: "Yandex",
    position: "Middle Frontend Engineer",
    status: "Applied",
    salary: "260 000 RUB",
    location: "Belgrade",
    appliedAt: "2026-07-09",
    contactName: "Ilya Novikov",
    notes: "Strong emphasis on product metrics and experimentation mindset.",
  },
  {
    id: "app-3",
    company: "Avito",
    position: "Frontend Platform Engineer",
    status: "Offer",
    salary: "310 000 RUB",
    location: "Remote",
    appliedAt: "2026-06-25",
    contactName: "Maksim Sokolov",
    notes: "Offer received. Need to discuss growth ladder and responsibilities.",
  },
  {
    id: "app-4",
    company: "Miro",
    position: "React Developer",
    status: "Rejected",
    salary: "4 500 USD",
    location: "Amsterdam",
    appliedAt: "2026-06-12",
    contactName: "Kate Lewis",
    notes: "Feedback: better examples of ownership and stakeholder communication.",
  },
  {
    id: "app-5",
    company: "JetBrains",
    position: "UI Engineer",
    status: "Interview",
    salary: "280 000 RUB",
    location: "Prague",
    appliedAt: "2026-07-10",
    contactName: "Roman Vasiliev",
    notes: "Next step is live coding with forms and state modeling.",
  },
  {
    id: "app-6",
    company: "Ozon",
    position: "Frontend Developer",
    status: "Applied",
    salary: "210 000 RUB",
    location: "Remote",
    appliedAt: "2026-07-11",
    contactName: "Nikita Smirnov",
    notes: "Need to ask about product analytics and release cadence.",
  },
  {
    id: "app-7",
    company: "Wise",
    position: "Product Frontend Engineer",
    status: "Interview",
    salary: "5 200 USD",
    location: "Tallinn",
    appliedAt: "2026-07-01",
    contactName: "Marta Klein",
    notes: "Prepare examples of performance optimizations and accessibility fixes.",
  },
  {
    id: "app-8",
    company: "Kontur",
    position: "React Engineer",
    status: "Applied",
    salary: "200 000 RUB",
    location: "Yekaterinburg",
    appliedAt: "2026-07-08",
    contactName: "Daria Abramova",
    notes: "Asked for practical examples with tables and complex forms.",
  },
];

export type SessionUser = {
  email: string;
  name: string;
};

export function ensureSeedData() {
  const items = readStorage<Application[]>(APPLICATIONS_KEY, []);

  if (items.length === 0) {
    writeStorage(APPLICATIONS_KEY, seedApplications);
  }
}

export function readApplications() {
  ensureSeedData();
  return readStorage<Application[]>(APPLICATIONS_KEY, seedApplications);
}

export function writeApplications(items: Application[]) {
  writeStorage(APPLICATIONS_KEY, items);
}

export function readSession() {
  return readStorage<SessionUser | null>(SESSION_KEY, null);
}

export function writeSession(user: SessionUser | null) {
  if (user) {
    writeStorage(SESSION_KEY, user);
    return;
  }

  window.localStorage.removeItem(SESSION_KEY);
}

export function countStatuses(items: Application[]) {
  const stats: Record<ApplicationStatus, number> = {
    Applied: 0,
    Interview: 0,
    Offer: 0,
    Rejected: 0,
  };

  items.forEach((item) => {
    stats[item.status] += 1;
  });

  return stats;
}
