import { Component, OnInit, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-user-form',
  styleUrl: './user-form.css',
  templateUrl: './user-form.html',
})
export class UserForm implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);

  id = input<string>(); 
  error = signal('');

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.minLength(6)],
    title: [''],
  });

  ngOnInit() {
    const id = this.id();
    if (id) {
      this.userService.getById(id).subscribe({
        next: (user) => this.form.patchValue(user),
        error: () => this.error.set('Utilisateur introuvable'),
      });
    } else {
      this.form.controls.password.addValidators(Validators.required);
      this.form.controls.password.updateValueAndValidity();
    }
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); 
      return;
    }
    const id = this.id();
    const data = this.form.getRawValue();
    const request = id
      ? this.userService.update(id, data)
      : this.userService.create(data);
    request.subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => this.error.set(err.error?.message ?? 'Enregistrement impossible'),
    });
  }
}
