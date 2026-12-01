import { Component, signal } from '@angular/core';
import { form, FormField, minLength, pattern, required } from '@angular/forms/signals';

interface UserProfile {
  username: string;
  userEmail: string;
}

@Component({
  imports: [FormField],
  selector: 'app-teoria19',
  styleUrl: './teoria19.css',
  templateUrl: './teoria19.html',
})
export class Teoria19 {
  profileModel = signal<UserProfile>({
    username: '',
    userEmail: '',
  });

  profileForm = form(this.profileModel, (schema) => {
    required(schema.username, { message: 'Username is required' });
    minLength(schema.username, 3, { message: 'Username lenght minimun 3 characters' });
    required(schema.userEmail, { message: 'UserEmail is required' });
    pattern(schema.userEmail, new RegExp('^[\\s@]+@[^\\s@]+\\.[\\s@]{2,}$'), {
      message: 'Invalid email address',
    });
  });
}
