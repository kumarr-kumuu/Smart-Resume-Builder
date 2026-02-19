
import { Resume } from '../types';
import { getLocalResumes, putLocalResume, deleteLocalResume, getLocalResumeById } from './dbService';

/**
 * Fetches all resumes from the local browser database.
 */
export const fetchResumes = async (): Promise<Resume[]> => {
  const resumes = await getLocalResumes();
  return resumes.sort((a, b) => 
    new Date(b.lastEdited).getTime() - new Date(a.lastEdited).getTime()
  );
};

/**
 * Fetches a single resume by ID from IndexedDB.
 */
export const fetchResumeById = async (id: string): Promise<Resume | null> => {
  return await getLocalResumeById(id);
};

/**
 * Persists a resume to local IndexedDB. 
 */
export const saveResume = async (resume: Resume): Promise<Resume> => {
  const isNew = resume.id === 'new';
  
  const finalResume: Resume = {
    ...resume,
    id: isNew ? crypto.randomUUID() : resume.id,
    lastEdited: new Date().toISOString()
  };

  await putLocalResume(finalResume);
  
  window.dispatchEvent(new CustomEvent('sync-start'));
  setTimeout(() => window.dispatchEvent(new CustomEvent('sync-end')), 300);

  return finalResume;
};

export const deleteResume = async (id: string): Promise<void> => {
  await deleteLocalResume(id);
};
