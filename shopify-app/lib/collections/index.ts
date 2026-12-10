import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { staticStorefrontClient } from '../storefront-static';
import { COLLECTIONS_QUERY } from './queries';

export const getAllCollections = async () => {
  'use cache';
  cacheLife('hours');
  cacheTag('collections');

  const { data, errors } = await staticStorefrontClient.graphql(
    COLLECTIONS_QUERY,
    { variables: { first: 100 } },
  );
  if (errors) {
    console.error(JSON.stringify(errors, null, 2));
    return [];
  }
  const all = data.collections.edges.map((edge) => ({ ...edge.node }));
  return all;
};
