//const API_BASE_URL = 'http://localhost:3000';

const API_BASE_URL = 'http://10.159.218.121:3000';
export interface MediaItem {
  name: string;
  type: 'image' | 'video';
  url: string;
}

export interface GalleryResponse {
  page: number;
  limit: number;
  total: number;
  data: MediaItem[];
}

export interface GalleryError {
  error: string;
}

export async function fetchGallery(page: number = 1, limit: number = 30): Promise<GalleryResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/gallery?page=${page}&limit=${limit}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch gallery: ${response.statusText}`);
    }
    
    return response.json();
  } catch (error) {
    throw new Error(`Network error: Unable to connect to the server at ${API_BASE_URL}. Please ensure the server is running.`);
  }
}

export async function checkMediaExists(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}
