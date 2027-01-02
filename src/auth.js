// Role config, demo accounts and session persistence for the login flow.
// NOTE: accounts are checked in the browser only. This gates the UI for demos;
// it does not protect data. Real accounts need server-side authentication.

const SESSION_KEY = 'voltcraft_user';

// homeTab: the view a role lands on after signing in.
// navTabs: the navigation tabs that role can see.
export const ROLES = {
  engineer: {
    label: 'District Engineer',
    homeTab: 'engineer',
    navTabs: ['engineer', 'admin', 'blueprint']
  },
  technician: {
    label: 'Technician App',
    homeTab: 'tech',
    navTabs: ['tech']
  },
  customer: {
    label: 'Customer Portal',
    homeTab: 'customer',
    navTabs: ['customer']
  }
};

export const DEMO_USERS = [
  { role: 'engineer', email: 'engineer@voltcraft.in', password: 'volt123', name: 'District Engineer' },
  // Same person the Technician App selects by default (TECH-02).
  { role: 'technician', email: 'tech@voltcraft.in', password: 'volt123', name: 'Ananya Gogoi' },
  { role: 'customer', email: 'customer@voltcraft.in', password: 'volt123', name: 'Demo Customer' }
];

export const normalizeEmail = (email) => email.trim().toLowerCase();

export function loadSession() {
  try {
    const user = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (user && Object.hasOwn(ROLES, user.role) && typeof user.email === 'string') return user;
  } catch {
    // Storage blocked or corrupted: treat as signed out.
  }
  return null;
}

export function saveSession(user) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch {
    // Storage blocked: the user stays signed in until the page is refreshed.
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage blocked: nothing was saved.
  }
}
