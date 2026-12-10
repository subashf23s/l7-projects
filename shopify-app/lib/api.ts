import { cacheLife, cacheTag } from 'next/cache';
import { staticStorefrontClient } from './storefront-static';
import { PRODUCT_QUERY } from './queries';

export const getProduct = async (handle: string) => {
  'use cache';
  cacheLife('hours');
  cacheTag(`product:${handle}`);
  try {
    const { data, errors } = await staticStorefrontClient.graphql(
      PRODUCT_QUERY,
      {
        variables: { handle },
      },
    );
    if (errors) console.error('Product query failed : ', errors);
    return data?.product ?? null;
  } catch (error) {
    console.error('Product query failed : ', error);
    return null;
  }
};
