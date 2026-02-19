
import { User } from '../types';

const USER_REGISTRY_KEY = 'smart_resume_user_registry';

const getRegistry = (): any[] => {
  const data = localStorage.getItem(USER_REGISTRY_KEY);
  return data ? JSON.parse(data) : [];
};

const saveToRegistry = (users: any[]) => {
  localStorage.setItem(USER_REGISTRY_KEY, JSON.stringify(users));
};

interface AuthResponse {
  user: User;
  token: string;
}

export const signupUser = async (userData: any): Promise<AuthResponse> => {
  // Artificial delay for UX feel
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const users = getRegistry();
  if (users.find(u => u.email === userData.email)) {
    throw new Error('An account with this email already exists locally.');
  }

  const newUser = {
    ...userData,
    id: crypto.randomUUID(),
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=e50914&color=fff`,
    plan: 'Free'
  };

  users.push(newUser);
  saveToRegistry(users);

  return {
    user: newUser,
    token: 'local-session-token-' + newUser.id
  };
};

export const loginUser = async (userData: any): Promise<AuthResponse> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  const users = getRegistry();
  const user = users.find(u => u.email === userData.email && u.password === userData.password);

  if (!user) {
    throw new Error('Invalid email or password.');
  }

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      avatar: user.avatar,
      plan: user.plan || 'Free'
    },
    token: 'local-session-token-' + user.id
  };
};

export const sendOTP = async (phone: string): Promise<void> => {
  console.log(`[LOCAL MOCK] OTP Sent to ${phone}: 123456`);
};

export const verifyOTP = async (phone: string, code: string): Promise<void> => {
  if (code !== '123456') throw new Error('Invalid code. Use 123456 for testing.');
};

export const resetPasswordWithOTP = async (phone: string, password: string): Promise<void> => {
  const users = getRegistry();
  const index = users.findIndex(u => u.phone === phone);
  if (index === -1) throw new Error('User not found.');
  
  users[index].password = password;
  saveToRegistry(users);
};
