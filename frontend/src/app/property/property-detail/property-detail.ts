import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Property } from '../property';
import { HttpClientModule } from '@angular/common/http';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-property-detail',
  templateUrl: './property-detail.html',
  styleUrl: './property-detail.scss',
  imports: [CommonModule, RouterModule, HttpClientModule],
})
export class PropertyDetail implements OnInit {
  property: any = null;
  error = '';

  constructor(private route: ActivatedRoute, private propertyService: Property) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.propertyService.getById(id).subscribe({
        next: (data) => (this.property = data),
        error: (err) => (this.error = err.error.message || 'Failed to load property'),
      });
    }
  }
}
