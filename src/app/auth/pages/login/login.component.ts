import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Credenciales } from '../../interfaces/credential.interface';
import { Router } from '@angular/router';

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

  private authService = inject(AuthService);
  private router = inject(Router);
  public enviarFormulario() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
    }
    const credentiales: Partial<Credenciales> = {
      ...(this.form.value as any),
    };
    this.authService.login(credentiales).subscribe({
      next: (response) => {
        if (response) {
          this.router.navigateByUrl('productos');
        }
      },
    });
  }

  esValido(campo: string): boolean | null {
    const control = this.form.get(campo);
    return !!control && control.errors && control.touched;
  }
}
