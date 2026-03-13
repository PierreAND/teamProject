import { CreateHikeDTO } from "../hike/createHike.dto.js";
import {LikeDto} from "../likes/like.dto.js";

export interface UserDTO {
  id: number
  firstName: string
  lastName: string
  email: string
  pseudo: string
  city: string
  hikes: CreateHikeDTO[]
  likes: LikeDto[]
}
