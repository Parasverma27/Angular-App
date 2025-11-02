import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Property } from '../property';
import { HttpClientModule } from '@angular/common/http';
import { Auth } from '../../auth/auth';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-property-form',
  templateUrl: './property-form.html',
  styleUrl: './property-form.scss',
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
})
export class PropertyForm implements OnInit {
  title = '';
  description = '';
  price: number | null = null;
  location = '';
  error = '';
  isEdit = false;
  propertyId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private propertyService: Property,
    private auth: Auth
  ) {}

  ngOnInit() {
    this.propertyId = this.route.snapshot.paramMap.get('id');
    this.isEdit = !!this.propertyId;
    if (this.isEdit && this.propertyId) {
      this.propertyService.getById(this.propertyId).subscribe({
        next: (data) => {
          this.title = data.title;
          this.description = data.description;
          this.price = data.price;
          this.location = data.location;
        },
        error: (err) => (this.error = err.error.message || 'Failed to load property'),
      });
    }
  }

  saveProperty() {
    const token = this.auth.getToken();
    if (!token) return;
    const propertyData = {
      title: this.title,
      description: this.description,
      price: this.price,
      location: this.location,
    };
    if (this.isEdit && this.propertyId) {
      this.propertyService.update(this.propertyId, propertyData, token).subscribe({
        next: () => this.router.navigate(['/properties']),
        error: (err) => (this.error = err.error.message || 'Update failed'),
      });
    } else {
      this.propertyService.create(propertyData, token).subscribe({
        next: () => this.router.navigate(['/properties']),
        error: (err) => (this.error = err.error.message || 'Create failed'),
      });
    }
  }
}
