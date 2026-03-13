import {UserDTO} from "../user/user.dto.js";

export interface CommentDTO {
  id: number;
  content: string;
  hike_id: number;
  user_id: number;
  user?: UserDTO;
}
