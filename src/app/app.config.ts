import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideExternalRouter } from '@daffodil/external-router';
import { provideVercelImageLoader } from '@daffodil/core';
import { provideDaffInMemoryDriver } from '@daffodil/driver/in-memory';
import { provideDaffProductInMemoryDriver } from '@daffodil/product/driver/in-memory';
import { provideDaffNavigationInMemoryDriver } from '@daffodil/navigation/driver/in-memory';
import { provideDaffExternalRouterInMemoryDriver } from '@daffodil/external-router/driver/in-memory';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideExternalRouter(),
    provideVercelImageLoader('https://assets.daff.io', { quality: 25, defaultWidth: 256 }),
    provideDaffInMemoryDriver({ apiBase: 'daff-in-memory-web-api', passThroughUnknownRequests: true }),
    provideDaffProductInMemoryDriver(),
    provideDaffNavigationInMemoryDriver(),
    provideDaffExternalRouterInMemoryDriver()]
};
