import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {

  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {

      const token = params['token'];

      if (token) {

        localStorage.setItem('token', token);
        localStorage.setItem('email', params['email']);
        localStorage.setItem('role', params['role']);

        this.router.navigate(['/dashboard']);

      }

    });

  }

  login() {

    this.authService.login(this.email, this.password)
      .subscribe({

        next: (response) => {

          localStorage.setItem("token", response.token);
          localStorage.setItem("email", response.email);
          localStorage.setItem("role", response.role);

          this.router.navigate(['/dashboard']);

        },

        error: () => {

          alert("Invalid Email or Password");

        }

      });

  }

  googleLogin() {

    window.location.href =
      "http://localhost:8080/oauth2/authorization/google";

  }

}