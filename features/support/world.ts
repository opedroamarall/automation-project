import dotenv from 'dotenv';

dotenv.config();

import {
  IWorldOptions,
  World,
  setWorldConstructor,
} from '@cucumber/cucumber';

import {
  APIRequestContext,
  Browser,
  BrowserContext,
  Page,
} from '@playwright/test';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  request!: APIRequestContext;

  email!: string;
  categoria!: string;

  usuarioCriado = false;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);