import {
  createShopifyRequestContext,
  createStorefrontClient,
} from '@shopify/hydrogen';
import 'server-only';

export const staticStorefrontClient = createStorefrontClient({
  type: 'public',
  requestContext: createShopifyRequestContext({
    request: { headers: new Headers() },
    i18n: { country: 'US', language: 'EN' },
  }),
  config: {
    storeDomain: process.env.SHOPIFY_STORE_DOMAIN!,
    publicStorefrontToken: process.env.SHOPIFY_STOREFRONT_PUBLIC_ACCESS_TOKEN!,
  },
});
