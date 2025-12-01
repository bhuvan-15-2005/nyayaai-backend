import { User } from '../types';

// --- Mock Database ---
// In a real application, this data would come from a backend server.
const MOCK_USERS: { [email: string]: Omit<User, 'email'> & { passwordHash: string } } = {
  'user@nyaya.ai': {
    id: 'user-001',
    fullName: 'Aarav Sharma',
    role: 'User',
    passwordHash: 'hashed_password_for_user', // In a real app, this would be a proper hash
  },
  'officer@nyaya.ai': {
    id: 'officer-001',
    fullName: 'Priya Singh',
    role: 'Law Officer',
    passwordHash: 'hashed_password_for_officer',
  },
};

const SESSION_STORAGE_KEY = 'nyayaai_user_session';

// --- Service Functions ---

export const login = (email: string, password: string, rememberMe: boolean): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const storedUser = MOCK_USERS[email.toLowerCase()];
      // This is a mock password check. A real app would compare hashes securely.
      if (storedUser && (password === 'Password123!' || storedUser.passwordHash.startsWith('hashed'))) {
        const user: User = {
          id: storedUser.id,
          fullName: storedUser.fullName,
          email: email.toLowerCase(),
          role: storedUser.role,
        };
        // Store session
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
        resolve(user);
      } else {
        reject(new Error('Invalid email or password.'));
      }
    }, 1000);
  });
};

export const signup = (userData: Pick<User, 'fullName' | 'email' | 'role'> & { password: string }): Promise<void> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const { email, fullName, password, role } = userData;
            if (MOCK_USERS[email.toLowerCase()]) {
                return reject(new Error('An account with this email already exists.'));
            }
            if (password.length < 8) {
                return reject(new Error('Password must be at least 8 characters long.'));
            }
            // Add new user to mock DB
            MOCK_USERS[email.toLowerCase()] = {
                id: `user-${Date.now()}`,
                fullName,
                role,
                passwordHash: `hashed_${password}`,
            };
            resolve();
        }, 1500);
    });
};

export const logout = (): void => {
  localStorage.removeItem(SESSION_STORAGE_KEY);
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
};

export const getCurrentUser = (): User | null => {
  try {
    const sessionData = localStorage.getItem(SESSION_STORAGE_KEY) || sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (sessionData) {
      return JSON.parse(sessionData) as User;
    }
    return null;
  } catch (error) {
    console.error("Failed to parse user session data", error);
    return null;
  }
};


export const forgotPassword = (email: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (MOCK_USERS[email.toLowerCase()]) {
                console.log(`Password reset code for ${email}: 123456 (simulation)`);
                resolve();
            } else {
                reject(new Error("No account found with that email address."));
            }
        }, 1000);
    });
};


export const resetPassword = (email: string, code: string, newPassword: string): Promise<void> => {
     return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!MOCK_USERS[email.toLowerCase()]) {
                return reject(new Error("Invalid email for password reset."));
            }
            if (code !== '123456') { // Mocking the verification code
                return reject(new Error("Invalid or expired reset code."));
            }
             if (newPassword.length < 8) {
                return reject(new Error('Password must be at least 8 characters long.'));
            }
            // Update "password" in mock DB
            MOCK_USERS[email.toLowerCase()].passwordHash = `hashed_${newPassword}`;
            resolve();
        }, 1500);
    });
}
