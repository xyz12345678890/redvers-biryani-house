import { MenuItem, Category, Special } from '@/types';
import seedData from '@/data/seed.json';

export const loadSeedData = () => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('restaurant-data');
    if (stored) {
      return JSON.parse(stored);
    }
  }
  return seedData;
};

export const saveData = (data: any) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('restaurant-data', JSON.stringify(data));
  }
};

export const exportData = () => {
  const data = loadSeedData();
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `redvers-data-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const importData = (file: File): Promise<any> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        saveData(data);
        resolve(data);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
};