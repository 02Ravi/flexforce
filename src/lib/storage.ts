import fs from 'fs';
import path from 'path';
import type { Application } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const APPLICATIONS_FILE = path.join(DATA_DIR, 'applications.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(APPLICATIONS_FILE)) {
    fs.writeFileSync(APPLICATIONS_FILE, '[]', 'utf-8');
  }
}

function normalizeApplication(app: Application): Application {
  if (!app.answers) return { ...app, answers: [] };
  return {
    ...app,
    answers: app.answers.map((a) => ({
      ...a,
      expectedAnswer: a.expectedAnswer ?? '',
    })),
  };
}

export function readApplications(): Application[] {
  ensureDataDir();
  const raw = fs.readFileSync(APPLICATIONS_FILE, 'utf-8');
  const parsed = JSON.parse(raw) as Application[];
  return parsed.map(normalizeApplication);
}

export function writeApplications(applications: Application[]): void {
  ensureDataDir();
  fs.writeFileSync(APPLICATIONS_FILE, JSON.stringify(applications, null, 2), 'utf-8');
}

export function getApplicationById(id: string): Application | undefined {
  return readApplications().find((app) => app.id === id);
}

export function addApplication(application: Application): Application {
  const applications = readApplications();
  applications.push(application);
  writeApplications(applications);
  return application;
}

export function updateApplication(
  id: string,
  updates: Partial<Application>
): Application | undefined {
  const applications = readApplications();
  const index = applications.findIndex((app) => app.id === id);
  if (index === -1) return undefined;

  applications[index] = { ...applications[index], ...updates };
  writeApplications(applications);
  return applications[index];
}

export function sortApplications(applications: Application[]): Application[] {
  const statusOrder = { ready: 0, analyzing: 1, submitted: 2, failed: 3 };

  return [...applications].sort((a, b) => {
    const statusDiff = statusOrder[a.status] - statusOrder[b.status];
    if (statusDiff !== 0) return statusDiff;

    const scoreA = a.analysis?.fitScore ?? -1;
    const scoreB = b.analysis?.fitScore ?? -1;
    return scoreB - scoreA;
  });
}
