
import { User } from '../types';

const USER_REGISTRY_KEY = 'smart_resume_user_registry';

export const updateProfile = async (userData: Partial<User>): Promise<User> => {
  const stored = localStorage.getItem('smart_resume_user');
  if (!stored) throw new Error('No active session.');

  const currentUser = JSON.parse(stored);
  const updatedUser = { ...currentUser, ...userData };

  // Update session
  localStorage.setItem('smart_resume_user', JSON.stringify(updatedUser));

  // Update registry
  const registryData = localStorage.getItem(USER_REGISTRY_KEY);
  if (registryData) {
    const registry = JSON.parse(registryData);
    const index = registry.findIndex((u: any) => u.id === currentUser.id);
    if (index !== -1) {
      registry[index] = { ...registry[index], ...userData };
      localStorage.setItem(USER_REGISTRY_KEY, JSON.stringify(registry));
    }
  }

  return updatedUser;
};

export const changePassword = async (current: string, next: string): Promise<void> => {
  const stored = localStorage.getItem('smart_resume_user');
  if (!stored) throw new Error('No active session.');

  const currentUser = JSON.parse(stored);
  const registryData = localStorage.getItem(USER_REGISTRY_KEY);
  
  if (registryData) {
    const registry = JSON.parse(registryData);
    const index = registry.findIndex((u: any) => u.id === currentUser.id);
    
    if (index !== -1) {
      if (registry[index].password !== current) {
        throw new Error('Incorrect current password.');
      }
      registry[index].password = next;
      localStorage.setItem(USER_REGISTRY_KEY, JSON.stringify(registry));
    }
  }
};
