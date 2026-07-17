import { ApplicationStatus, statusLabels } from "../../../shared/types/application";

export function StatusChip({ status }: { status: ApplicationStatus }) {
  return <span className={`status-chip status-chip--${status.toLowerCase()}`}>{statusLabels[status]}</span>;
}
