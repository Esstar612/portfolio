const OWNER_KEY = 'portfolio-owner';
const OWNER_PARAM = 'owner';

export function isOwner(): boolean {
  try {
    const choice = new URLSearchParams(window.location.search).get(OWNER_PARAM);
    if (choice === 'on') localStorage.setItem(OWNER_KEY, '1');
    if (choice === 'off') localStorage.removeItem(OWNER_KEY);
    return localStorage.getItem(OWNER_KEY) === '1';
  } catch {
    return false;
  }
}
