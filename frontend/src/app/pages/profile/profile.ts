import { PetsList } from '@/pets';
import { ProfileView } from '@/users';
import { Component } from '@angular/core';

@Component({
  selector: 'pawdar-profile',
  imports: [ProfileView, PetsList],
  template: `
    <pawdar-profile-view />
    <pawdar-pets-list />
  `,
  host: {
    class: 'flex flex-col items-center gap-4',
  },
})
class Profile {}

export default Profile;
