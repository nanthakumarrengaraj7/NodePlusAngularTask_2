import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RegisterService } from '../register-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  user = {
    email: '', password: ''
  };

  constructor(
    private registerService: RegisterService,
    private router: Router
  ) { }

  login() {
    this.registerService.login(this.user).subscribe({
      next: () => {
        alert('Login Successfull!');
        this.router.navigate(['/welcome'])
      },
      error: err => alert(err.error.message)
    })
  }
}
