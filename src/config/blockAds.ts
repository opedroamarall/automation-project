import { BrowserContext } from '@playwright/test';

export async function blockAds(context: BrowserContext): Promise<void> {
  await context.route('**/*', async (route) => {
    const url = route.request().url();

    const blockedDomains = [
      'googleads',
      'googlesyndication',
      'doubleclick',
      'adservice',
      'adsbygoogle',
    ];

    const shouldBlock = blockedDomains.some((domain) =>
      url.includes(domain),
    );

    if (shouldBlock) {
      await route.abort('blockedbyclient');
      return;
    }

    await route.continue();
  });
}