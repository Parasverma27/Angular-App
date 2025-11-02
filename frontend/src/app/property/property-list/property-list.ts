import { Component, OnInit } from '@angular/core';
import { Property } from '../property';
import { HttpClientModule } from '@angular/common/http';
import { Auth } from '../../auth/auth';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-property-list',
  templateUrl: './property-list.html',
  styleUrl: './property-list.scss',
  imports: [CommonModule, RouterModule, HttpClientModule],
})
export class PropertyList implements OnInit {
  properties: any[] = [];
  error = '';

  constructor(private propertyService: Property, private auth: Auth, private router: Router) {}

  ngOnInit() {
    this.propertyService.getAll().subscribe({
      next: (data) => (this.properties = data),
      error: (err) => (this.error = err.error.message || 'Failed to load properties'),
    });
  }

  deleteProperty(id: string) {
    const token = this.auth.getToken();
    if (!token) return;
    this.propertyService.delete(id, token).subscribe({
      next: () => {
        this.properties = this.properties.filter(p => p._id !== id);
      },
      error: (err) => (this.error = err.error.message || 'Delete failed'),
    });
  }

  editProperty(id: string) {
    this.router.navigate(['/properties', id, 'edit']);
  }
}
