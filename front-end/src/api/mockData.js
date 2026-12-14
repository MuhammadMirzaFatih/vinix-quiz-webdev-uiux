/**
 * VINIX7 Interactive Mini-Course & Assessment Platform
 * Standalone & LocalStorage State Manager (10 Modul, 450 Soal, Rubrik Lengkap)
 */

import { STANDALONE_COURSES, STANDALONE_QUESTIONS } from './standaloneData';

export const INITIAL_COURSES = STANDALONE_COURSES;
export const MOCK_QUESTIONS = STANDALONE_QUESTIONS;

/**
 * Resolusi ID modul dari berbagai format (c1..c10, 1..10, modul-1..modul-10, UUID backend)
 */
export function resolveCourseId(rawId) {
  if (!rawId) return 'c1';
  const clean = String(rawId).trim();

  const byId = INITIAL_COURSES.find(c => c.id === clean || c.backendId === clean);
  if (byId) return byId.id;

  if (/^\d+$/.test(clean)) {
    const byNum = INITIAL_COURSES.find(c => c.urutan === Number(clean));
    if (byNum) return byNum.id;
  }

  const modMatch = clean.match(/^modul-(\d+)$/i);
  if (modMatch) {
    const byMod = INITIAL_COURSES.find(c => c.urutan === Number(modMatch[1]));
    if (byMod) return byMod.id;
  }

  return clean;
}

const STORAGE_KEY_PROGRESS = 'vinix7_progress_state';
const STORAGE_KEY_ATTEMPTS = 'vinix7_attempts_state';

function getActiveUserKeySuffix() {
  try {
    const rawUser = localStorage.getItem('vinix7_user');
    if (rawUser) {
      const parsed = JSON.parse(rawUser);
      if (parsed?.id) return `_${parsed.id}`;
    }
  } catch {
    // Abaikan jika JSON user korup
  }
  return '';
}

function createInitialProgress() {
  const initial = {};
  for (const course of INITIAL_COURSES) {
    initial[course.id] = {
      status: course.urutan === 1 ? 'unlocked' : 'locked',
      bagianSelesai: [],
      nilaiTerbaik: 0
    };
  }
  return initial;
}

export function getStoredProgress() {
  const key = `${STORAGE_KEY_PROGRESS}${getActiveUserKeySuffix()}`;
  const raw = localStorage.getItem(key);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      // Pastikan seluruh 10 modul selalu ada di map
      const merged = createInitialProgress();
      for (const cid of Object.keys(merged)) {
        if (parsed[cid]) merged[cid] = parsed[cid];
      }
      return merged;
    } catch (e) {
      console.error('Error parsing progress:', e);
    }
  }

  const initial = createInitialProgress();
  localStorage.setItem(key, JSON.stringify(initial));
  return initial;
}

export function saveStoredProgress(progress) {
  const key = `${STORAGE_KEY_PROGRESS}${getActiveUserKeySuffix()}`;
  localStorage.setItem(key, JSON.stringify(progress));
}

export function getStoredAttempts() {
  const key = `${STORAGE_KEY_ATTEMPTS}${getActiveUserKeySuffix()}`;
  const raw = localStorage.getItem(key);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.error('Error parsing attempts:', e);
    }
  }
  return [];
}

export function saveStoredAttempts(attempts) {
  const key = `${STORAGE_KEY_ATTEMPTS}${getActiveUserKeySuffix()}`;
  localStorage.setItem(key, JSON.stringify(attempts));
}

export function clearStoredUserState() {
  const suffix = getActiveUserKeySuffix();
  localStorage.removeItem(`${STORAGE_KEY_PROGRESS}${suffix}`);
  localStorage.removeItem(`${STORAGE_KEY_ATTEMPTS}${suffix}`);
  localStorage.removeItem(STORAGE_KEY_PROGRESS);
  localStorage.removeItem(STORAGE_KEY_ATTEMPTS);
}
