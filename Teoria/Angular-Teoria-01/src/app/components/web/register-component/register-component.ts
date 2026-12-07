import { Component, computed, signal } from '@angular/core';
import { RegisterModel } from '../../../common/interfaces/register.model';
import { form, FormField, minLength, pattern, required, schema, validate } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-register-component',
  styleUrl: './register-component.css',
  templateUrl: './register-component.html',
})
export class RegisterComponent {
  readonly registerModel = signal<RegisterModel>({
    fullname: '',
    email: '',
    password: '',
    confirmPassword: '',
    address: {
      street: '',
      city: '',
      postalCode: '',
      country: 'España',
    },
    acceptTerms: false,
  });

  registerForm = form(this.registerModel, (schema) => {
    required(schema.fullname, { message: 'El nombre completo es obligatorio' });
    minLength(schema.fullname, 3, { message: 'El nombre debe tener al menos 3 caracteres' });
    required(schema.email, { message: 'El email es obligatorio' });
    pattern(schema.email, new RegExp('^[\\s@]+@[^\\s@]+\\.[\\s@]{2,}$'), {
      message: 'El email es obligatorio',
    });

    required(schema.password, { message: 'La contraseña es obligatoria' });
    minLength(schema.password, 8, { message: 'La contraseña debe de tener al menos 8 caracteres' });
    pattern(schema.password, new RegExp('^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$'), {
      message: 'El password debe tener una mayuscula, un numero y 8 caracteres',
    });

    required(schema.confirmPassword, { message: 'Debes confirmar la contraseña' });
    validate(schema.confirmPassword, ({ value, valueOf }) => {
      const passwordValue = valueOf(schema.password);
      if (value() && passwordValue && value() !== passwordValue) {
        return {
          kind: 'passwordMismatch',
          message: 'Las contraseñas no coinciden',
        };
      }
      return null;
    });

    required(schema.address.street, { message: 'La calle es obligatoria' });
    required(schema.address.city, { message: 'La ciudad es obligatoria' });
    required(schema.address.postalCode, { message: 'El código postal es obligatorio' });
    required(schema.address.country, { message: 'El país es obligatorio' });

    required(schema.acceptTerms, {
      message: 'Debes aceptar los terminos y condiciones para registrarte.',
    });
  });

  passwordsMatch = computed(() => {
    const pwd = this.registerForm.password().value();
    const confirm = this.registerForm.confirmPassword().value();

    return pwd.length > 0 && pwd === confirm;
  });

  showPasswordMismatchAlert = computed(() => {
    const confirmField = this.registerForm.confirmPassword();
    return confirmField.touched() && !this.passwordsMatch();
  });

  canSubmit = computed(() => this.registerForm().valid());

  onSubmit(event: Event) {
    event.preventDefault();
    this.registerForm().markAsTouched();

    if (this.registerForm().invalid()) return;

    const { confirmPassword, ...payload } = this.registerModel();
    console.log('Registro listo para enviar: ' + payload);
  }
}
