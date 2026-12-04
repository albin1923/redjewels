import fs from "fs/promises";
import path from "path";
import os from "os";
import crypto from "crypto";
import {
  AchievementItem,
  ConstructionProject,
  EnquiryItem,
  GalleryItem,
  INITIAL_ACHIEVEMENTS,
  INITIAL_GALLERY,
  INITIAL_PROJECTS,
  INITIAL_SEASONS,
  SeasonRecord,
} from "./data";

export interface StoreSnapshot {
  gallery: GalleryItem[];
  achievements: AchievementItem[];
  projects: ConstructionProject[];
  seasons: SeasonRecord[];
  enquiries: EnquiryItem[];
  updatedAt: string;
}

const DEFAULT_SNAPSHOT = (): StoreSnapshot => ({
  gallery: [...INITIAL_GALLERY],
  achievements: [...INITIAL_ACHIEVEMENTS],
  projects: [...INITIAL_PROJECTS],
  seasons: [...INITIAL_SEASONS],
  enquiries: [],
  updatedAt: new Date().toISOString(),
});

const DATA_DIR = path.join(process.cwd(), ".data");
const PRIMARY_FILE = path.join(DATA_DIR, "store.json");
const FALLBACK_FILE = path.join(os.tmpdir(), "redjewels-store.json");

export const ADMIN_COOKIE_NAME = "rj_admin_session";

export function isAdminAuthConfigured(): boolean {
  return (
    (process.env.ADMIN_PIN?.trim().length ?? 0) >= 8 &&
    (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32
  );
}

declare global {
  // eslint-disable-next-line no-var
  var __rjStoreCache: StoreSnapshot | undefined;
  // eslint-disable-next-line no-var
  var __rjWriteChain: Promise<void> | undefined;
  // eslint-disable-next-line no-var
  var __rjStoreFilePath: string | undefined;
}

function getWriteChain(): Promise<void> {
  if (!globalThis.__rjWriteChain) {
    globalThis.__rjWriteChain = Promise.resolve();
  }
  return globalThis.__rjWriteChain;
}

async function resolveDataFile(): Promise<string> {
  if (globalThis.__rjStoreFilePath) return globalThis.__rjStoreFilePath;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.access(DATA_DIR, fs.constants.W_OK);
    globalThis.__rjStoreFilePath = PRIMARY_FILE;
    return PRIMARY_FILE;
  } catch {
    globalThis.__rjStoreFilePath = FALLBACK_FILE;
    return FALLBACK_FILE;
  }
}

export async function readStore(): Promise<StoreSnapshot> {
  if (globalThis.__rjStoreCache) {
    return globalThis.__rjStoreCache;
  }

  const file = await resolveDataFile();
  try {
    const raw = await fs.readFile(file, "utf8");
    const parsed = JSON.parse(raw) as Partial<StoreSnapshot>;
    const snapshot: StoreSnapshot = {
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : [...INITIAL_GALLERY],
      achievements: Array.isArray(parsed.achievements)
        ? parsed.achievements
        : [...INITIAL_ACHIEVEMENTS],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [...INITIAL_PROJECTS],
      seasons: Array.isArray(parsed.seasons) ? parsed.seasons : [...INITIAL_SEASONS],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };
    globalThis.__rjStoreCache = snapshot;
    return snapshot;
  } catch {
    const initial = DEFAULT_SNAPSHOT();
    globalThis.__rjStoreCache = initial;
    await persistSnapshot(initial).catch(() => {});
    return initial;
  }
}

async function persistSnapshot(snapshot: StoreSnapshot): Promise<void> {
  const file = await resolveDataFile();
  const tmpFile = `${file}.${process.pid}.tmp`;
  const payload = JSON.stringify(snapshot, null, 2);
  await fs.writeFile(tmpFile, payload, "utf8");
  await fs.rename(tmpFile, file);
}

export async function mutateStore<T>(
  mutator: (draft: StoreSnapshot) => T | Promise<T>
): Promise<{ snapshot: StoreSnapshot; result: T }> {
  let out!: { snapshot: StoreSnapshot; result: T };

  const next = getWriteChain().then(async () => {
    const current = await readStore();
    const draft: StoreSnapshot = {
      gallery: [...current.gallery],
      achievements: [...current.achievements],
      projects: [...current.projects],
      seasons: [...current.seasons],
      enquiries: [...current.enquiries],
      updatedAt: new Date().toISOString(),
    };
    const result = await mutator(draft);
    draft.updatedAt = new Date().toISOString();
    globalThis.__rjStoreCache = draft;
    await persistSnapshot(draft).catch(() => {});
    out = { snapshot: draft, result };
  });

  globalThis.__rjWriteChain = next.catch(() => {});
  await next;
  return out;
}

export async function resetStore(): Promise<StoreSnapshot> {
  const { snapshot } = await mutateStore((draft) => {
    const fresh = DEFAULT_SNAPSHOT();
    draft.gallery = fresh.gallery;
    draft.achievements = fresh.achievements;
    draft.projects = fresh.projects;
    draft.seasons = fresh.seasons;
    // Preserve submitted enquiries unless explicitly cleared
  });
  return snapshot;
}

export function cleanText(value: unknown, maxLen = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export function verifyAdminPin(pin: string): boolean {
  const expectedPin = process.env.ADMIN_PIN;
  return Boolean(expectedPin && pin.trim() === expectedPin);
}

export function signAdminToken(ttlMs = 1000 * 60 * 60 * 12): string {
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;
  if (!sessionSecret || sessionSecret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be configured with at least 32 characters.");
  }
  const exp = Date.now() + ttlMs;
  const payload = `admin.${exp}`;
  const sig = crypto.createHmac("sha256", sessionSecret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expStr, sig] = parts;
  if (role !== "admin") return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;
  if (!sessionSecret || sessionSecret.length < 32) return false;
  const expected = crypto
    .createHmac("sha256", sessionSecret)
    .update(`${role}.${expStr}`)
    .digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}
