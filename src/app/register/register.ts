import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  userForm: FormGroup;
  constructor(
    private fb: FormBuilder,
    private authService: Auth) {
    this.userForm = this.fb.group({
      email: '',
      password: ''
    });
  }
  onSubmit(){
    this.authService.register(this.userForm.value).subscribe();

  }
}


