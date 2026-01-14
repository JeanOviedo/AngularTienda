import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

// Check if we are in production
// Since we don't have environments folder explicitly, we can check a simple condition or just assume dev for now.
// However, the user request mentioned Angular is running in dev mode.
// To follow the recommendation:
// if (window.location.hostname !== 'localhost') {
//   enableProdMode();
// }

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
