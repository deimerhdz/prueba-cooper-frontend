import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export default class LoginComponent {
  private fb = inject(FormBuilder);
  public form = this.fb.group({
    email: ['', Validators.required],
    password: ['', Validators.required],
  });

  public enviarFormulario() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
    }
  }

  esValido(campo: string): boolean | null {
    const control = this.form.get(campo);
    return !!control && control.errors && control.touched;
  }
}
