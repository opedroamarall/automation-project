import dotenv from 'dotenv';
dotenv.config();

import {
  After,
  Before,
  Status,
  setDefaultTimeout,
} from '@cucumber/cucumber';

import {
  chromium,
  request,
} from '@playwright/test';

import fs from 'node:fs/promises';
import path from 'node:path';

import { CustomWorld } from './world';
import { TEST_USER } from '../../src/config/users';
import { blockAds } from '../../src/config/blockAds';

setDefaultTimeout(60_000);

Before(async function (this: CustomWorld) {
  this.browser = await chromium.launch({
    headless: process.env.CI === 'true',
  });

  this.context = await this.browser.newContext({
    baseURL: process.env.BASE_URL,
    serviceWorkers: 'block',

    recordVideo: {
      dir: path.resolve('test-results', 'videos'),
      size: {
        width: 1280,
        height: 720,
      },
    },
  });

  await blockAds(this.context);

  this.page = await this.context.newPage();

  this.request = await request.newContext({
    baseURL: process.env.BASE_URL,
  });
});

After(async function (
  this: CustomWorld,
  scenario,
) {
  const falhou =
    scenario.result?.status === Status.FAILED;

  const video = this.page?.video();

  try {
    if (falhou && this.page) {
      const screenshot = await this.page.screenshot({
        fullPage: true,
      });

      await this.attach(
        screenshot,
        'image/png',
      );
    }

    if (
      this.usuarioCriado &&
      this.email &&
      this.request
    ) {
      const response = await this.request.delete(
        '/api/deleteAccount',
        {
          form: {
            email: this.email,
            password: TEST_USER.password,
          },
        },
      );

      const body = await response.json();

      if (body.responseCode !== 200) {
        console.warn(
          `Não foi possível excluir o usuário BDD: ${body.message}`,
        );
      }
    }
  } finally {
    await this.request?.dispose();

    await this.context?.close();

    if (video) {
      const videoPath = await video.path();

      if (falhou) {
        const videoBuffer = await fs.readFile(videoPath);

        await this.attach(
          videoBuffer,
          'video/webm',
        );
      } else {
        await video.delete();
      }
    }

    await this.browser?.close();
  }
});