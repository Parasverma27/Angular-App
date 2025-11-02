import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PropertyList } from './property-list/property-list';
import { PropertyDetail } from './property-detail/property-detail';
import { PropertyForm } from './property-form/property-form';

const routes: Routes = [
  { path: '', component: PropertyList },
  { path: 'new', component: PropertyForm },
  { path: ':id', component: PropertyDetail },
  { path: ':id/edit', component: PropertyForm },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PropertyRoutingModule { }
