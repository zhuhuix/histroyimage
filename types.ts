
export interface EventCategory {
  id: string;
  name: string;
  icon: string;
}

export interface HistoricalEvent {
  id: string;
  name: string;
  description: string;
  backgroundImageUrl: string;
  detailedDescription: string;
  categoryId: string;
  year: string;
  prompt: string;
}
