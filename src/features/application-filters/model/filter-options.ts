import { allStatusLabel, applicationStatuses } from "../../../shared/types/application";

export const statusOptions = [allStatusLabel, ...applicationStatuses] as const;
