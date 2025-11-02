import { Component, OnInit } from '@angular/core';
import { User } from '../user';
import { HttpClientModule } from '@angular/common/http';
import { Auth } from '../../auth/auth';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
  imports: [CommonModule, HttpClientModule],
})
export class Profile implements OnInit {
  user: any = null;
  error = '';

  constructor(private userService: User, private auth: Auth) {}

  ngOnInit() {
    const token = this.auth.getToken();
    if (!token) return;
    this.userService.getProfile(token).subscribe({
      next: (data) => (this.user = data),
      error: (err) => (this.error = err.error.message || 'Failed to load profile'),
    });
  }
}
