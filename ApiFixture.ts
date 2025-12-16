import { test as baseTest } from '@playwright/test';
import { JsonPlaceholderWrapper } from './JsonPlaceholderWrapper';
import { RequestsWrapper } from './RequestsWrapper';

type ApiFixture = {
  requestWrapper: RequestsWrapper;
  jsonPlaceholderWrapper: JsonPlaceholderWrapper;
};

export const test = baseTest.extend<ApiFixture>({
  requestWrapper: async ({ baseURL, extraHTTPHeaders }, use) => {
    if (!baseURL) {
      throw new Error('baseURL is not defined in Playwright project');
    }

    const requestWrapper = new RequestsWrapper(baseURL, extraHTTPHeaders ?? {});
    await use(requestWrapper);
  },
  
  jsonPlaceholderWrapper: async ({ baseURL, extraHTTPHeaders }, use) => {
    if (!baseURL) {
      throw new Error('baseURL is not defined in Playwright project');
    }

    const jsonPlaceholderWrapper = new JsonPlaceholderWrapper(baseURL, extraHTTPHeaders ?? {});
    await use(jsonPlaceholderWrapper);
  },
});

export { expect } from '@playwright/test';