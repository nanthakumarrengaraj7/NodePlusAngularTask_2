import { Component } from '@angular/core';
import { RegisterService } from '../register-service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user = {
    name: '', email: '', password: ''
  };

  constructor(
    private registerService: RegisterService,
    private router: Router
  ) { }

  register() {
    this.registerService.register(this.user).subscribe({
      next: () => {
        alert('Registered Successfully!');
        this.router.navigate(['/login'])
      },
      error: err => alert(err.error.message)
    });
  }
}
