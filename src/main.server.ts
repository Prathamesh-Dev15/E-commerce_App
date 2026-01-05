import { bootstrapApplication, type BootstrapContext } from '@angular/platform-browser';
import { provideServerRendering } from '@angular/platform-server';
import { App } from './app/app';
import { config } from './app/app.config.server';

export default async function bootstrapServer(context: BootstrapContext) {
  return bootstrapApplication(App, {
    ...config,
    providers: [
      ...(config.providers || []),
      provideServerRendering()
    ]
  }, context); // Pass the context here!
}
