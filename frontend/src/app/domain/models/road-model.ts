export interface Road {
  coordinates: [number, number][];
  distance: number;
  duration: number;
  distanceKm?: number;            
  durationFormatted?: string;      
}

