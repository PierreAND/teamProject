import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import FormsModule
import { User } from '../../../domain/models/user.model';
import { GetProfileConnectedUseCase } from '../../../application/profile/getProfileConnected.useCase';
import { updateProfileUseCase } from '../../../application/profile/updateProfile.useCase';
import { ComponentsModule } from "../components.module";
import { HikeCardComponent } from "../hike-card/hike-card.component";
import { ImageService } from '../../../infrastructure/services/image.service';

@Component({
  selector: 'app-user-profile',
  standalone: true,

  imports: [CommonModule, FormsModule, ComponentsModule, HikeCardComponent], 

  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent {
  user?: User;
  isEditing = false;
  updatedUser: Partial<User> = {};

  constructor(
    private getProfileUseCase: GetProfileConnectedUseCase,
    private updateProfileUseCase: updateProfileUseCase,
    private imageService: ImageService
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  private loadUserProfile(): void {
    this.getProfileUseCase.execute().subscribe(profil => {
      this.user = profil;
      this.user.hikes = this.user.hikes.map(hike => ({
        ...hike,
        imageUrl: this.imageService.getRandomImage()
      }));
    });
  }

  toggleEditMode(): void {
    this.isEditing = !this.isEditing;
    if (this.user) {
      this.updatedUser = { ...this.user }; 
    }
  }

  updateUserProfile(): void {
    if (this.updatedUser) {
      this.updateProfileUseCase.execute(this.updatedUser).subscribe(updatedUser => {
        this.user = updatedUser;
        this.isEditing = false;
      });
    }
  }

}

