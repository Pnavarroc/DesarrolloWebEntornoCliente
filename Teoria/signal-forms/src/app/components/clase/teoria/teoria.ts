import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';

interface LoginData{
  email: string;
  password: string;
}

@Component({
  imports: [
    FormsModule,
    FormField
  ],
  selector: 'app-teoria',
  styleUrl: './teoria.css',
  templateUrl: './teoria.html',
})
export class Teoria {
  //Antiguamente  en angular se trabajaba de esta manera:
  /*private readonly formBuilder: FormBuilder = inject(FormBuilder);

  nombre: string = "Angular";

  formPersona: FormGroup = this.formBuilder.group({
    nombre: ['', Validators.required],
    edad: [0, Validators.required]
  });*/

  //Nuevo

  loginModel = signal<LoginData>({
    email: '',
    password: ''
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
