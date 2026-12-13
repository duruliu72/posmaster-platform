export type Role = 'admin' | 'manager' | 'cashier';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  initials: string;
}

interface DemoAccount extends User {
  password: string;
}

/**
 * Demo accounts. This is a front-end only mock: credentials live in the bundle,
 * so replace `authenticate` with a real API call before shipping.
 */
export const demoAccounts: DemoAccount[] = [
  { id: 'u1', name: 'Admin User', email: 'admin@pos.demo', password: 'admin123', role: 'admin', initials: 'AU' },
  { id: 'u2', name: 'Maya Manager', email: 'manager@pos.demo', password: 'manager123', role: 'manager', initials: 'MM' },
  { id: 'u3', name: 'Carl Cashier', email: 'cashier@pos.demo', password: 'cashier123', role: 'cashier', initials: 'CC' },
];

export const roleLabels: Record<Role, string> = {
  admin: 'Administrator',
  manager: 'Store Manager',
  cashier: 'Cashier',
};

/** Simulates a login request. Resolves with the user or rejects with a message. */
export function authenticate(email: string, password: string): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const account = demoAccounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
      if (!account || account.password !== password) {
        reject(new Error('Invalid email or password.'));
        return;
      }
      const { password: _omit, ...user } = account;
      void _omit;
      resolve(user);
    }, 600);
  });
}
