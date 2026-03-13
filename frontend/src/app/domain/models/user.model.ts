import { Hike } from "./hike.model";

export interface User {
hikes: Hike[];
  Id: number;
  firstName: string;
  lastName: string;
  email: string;
  pseudo: string;
  city: string;
  CreatedAt: Date;
  UpdatedAt: Date;
}