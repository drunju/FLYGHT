
export interface Film {
  id: string;
  number: string;
  title: string;
  movie: string;
  year: string;
  director: string;
  description: string; // Initially static, then enriched by Gemini
  generatedFact?: string; // Content from Gemini
  iconType: 'jet' | 'rocket' | 'biplane' | 'spitfire' | 'satellite' | 'dragon';
  imageUrl: string;
}

export interface ScrollProgress {
  scrollY: number;
  progress: number;
}
