// export interface Session {
//   Id: number;
//   UserId: number;
//   Title: string;
//   Description: string;
//   Distance: number;
//   Elevation?: number;
//   Localisation: string;
//   rate?: number;
//   Path?: string;
//   Image?: string;
//   CreatedAt: Date;
//   UpdatedAt: Date;
// }

export interface Session {
  id?: number;
  date: Date;
  timerStart: Date;
  timerEnd: Date;
  description: string;
  distance: number;
  weather?: string;
  rank?: number;
  hikeId: number;
  createdAt?: Date;
}

