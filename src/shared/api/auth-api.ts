import { readSession, type SessionUser, writeSession } from "./mock-db";

const DEMO_EMAIL = "demo@offerflow.dev";
const DEMO_PASSWORD = "frontend";

function wait(ms = 500) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function loginRequest(payload: { email: string; password: string }) {
  await wait();

  if (payload.email !== DEMO_EMAIL || payload.password !== DEMO_PASSWORD) {
    throw new Error("Неверная почта или пароль");
  }

  const user: SessionUser = {
    email: payload.email,
    name: "Sergey Ivanov",
  };

  writeSession(user);
  return user;
}

export async function logoutRequest() {
  await wait(250);
  writeSession(null);
}

export function readStoredSession() {
  return readSession();
}

export const demoCredentials = {
  email: DEMO_EMAIL,
  password: DEMO_PASSWORD,
};
