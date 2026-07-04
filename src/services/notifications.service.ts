import { mock } from "./http";

export interface AppNotification {
  id: string;
  title: string;
  body?: string;
  createdAt: string;
  read: boolean;
  href?: string;
}

export const notificationsService = {
  async list(): Promise<AppNotification[]> {
    return mock([]);
  },
  async markRead(_id: string): Promise<void> {
    return mock(undefined);
  },
  async markAllRead(): Promise<void> {
    return mock(undefined);
  },
};
