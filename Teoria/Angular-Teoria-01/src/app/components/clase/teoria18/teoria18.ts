import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

interface LoginData {
  email: string;
  password: string;
}

@Component({
  imports: [FormField],
  selector: 'app-teoria18',
  styleUrl: './teoria18.css',
  templateUrl: './teoria18.html',
})
export class Teoria18 {
  loginModel = signal<LoginData>({
    email: '',
    password: '',
  });

  submited = signal<boolean>(false);

  loginForm = form(this.loginModel);

  protected onSubmit(event: SubmitEvent) {
    //console.log(event);
    event.preventDefault();

    const credentials = this.loginModel();
    this.submited.set(true);

    console.log('credentials', credentials);
  }
}
