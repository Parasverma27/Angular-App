import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: 'auth',
		loadChildren: () => import('./auth/auth-module').then(m => m.AuthModule)
	},
	{
		path: 'properties',
		loadChildren: () => import('./property/property-module').then(m => m.PropertyModule)
	},
	{
		path: 'user',
		loadChildren: () => import('./user/user-module').then(m => m.UserModule)
	},
	{ path: '', redirectTo: 'properties', pathMatch: 'full' },
];
