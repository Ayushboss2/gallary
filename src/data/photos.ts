export interface Photo {
  id: string;
  name: string;
  src: string;
  alt: string;
  type: 'image' | 'video';
  date: Date;
}

export interface PhotoGroup {
  label: string;
  date: Date;
  photos: Photo[];
}

export function groupPhotosByDate(photos: Photo[]): PhotoGroup[] {
  const groups: Map<string, Photo[]> = new Map();
  
  photos.forEach(photo => {
    const dateKey = photo.date.toDateString();
    if (!groups.has(dateKey)) {
      groups.set(dateKey, []);
    }
    groups.get(dateKey)!.push(photo);
  });

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  return Array.from(groups.entries())
    .map(([dateStr, photos]) => {
      const date = new Date(dateStr);
      let label: string;
      
      if (date.toDateString() === today.toDateString()) {
        label = 'Today';
      } else if (date.toDateString() === yesterday.toDateString()) {
        label = 'Yesterday';
      } else {
        label = date.toLocaleDateString('en-US', { 
          weekday: 'long', 
          month: 'long', 
          day: 'numeric' 
        });
      }
      
      return { label, date, photos };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}
