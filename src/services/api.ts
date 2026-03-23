import { Pet, Application, SuccessStory } from '../types';
import { PETS, APPLICATIONS, SUCCESS_STORIES } from '../constants';

const API_BASE_URL = 'http://localhost:8000/api';

/**
 * 取得所有寵物資料
 * 若後端無法連線或回傳異常，則退回使用假資料 (constants.ts)
 */
export const getPets = async (): Promise<Pet[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/pets`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data && data.length > 0 ? data : PETS;
  } catch (error) {
    console.error('Failed to fetch pets from API, falling back to mock data:', error);
    return PETS;
  }
};

/**
 * 取得單一寵物資料
 */
export const getPetById = async (id: string): Promise<Pet | undefined> => {
  try {
    const response = await fetch(`${API_BASE_URL}/pets/${id}`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch pet ${id} from API, falling back to mock data:`, error);
    return PETS.find(p => p.id === id);
  }
};

/**
 * 取得領養申請進度
 */
export const getApplications = async (): Promise<Application[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/applications`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data && data.length > 0 ? data : APPLICATIONS;
  } catch (error) {
    console.error('Failed to fetch applications from API, falling back to mock data:', error);
    return APPLICATIONS;
  }
};

/**
 * 取得成功案例故事
 */
export const getSuccessStories = async (): Promise<SuccessStory[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/success-stories`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data && data.length > 0 ? data : SUCCESS_STORIES;
  } catch (error) {
    console.error('Failed to fetch success stories from API, falling back to mock data:', error);
    return SUCCESS_STORIES;
  }
};

/**
 * 提交領養申請
 */
export const submitApplication = async (application: Omit<Application, 'id'>): Promise<Application> => {
  try {
    const response = await fetch(`${API_BASE_URL}/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(application),
    });
    if (!response.ok) throw new Error('Failed to submit application');
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    return { id: 'mock-' + Date.now(), ...application };
  }
};

