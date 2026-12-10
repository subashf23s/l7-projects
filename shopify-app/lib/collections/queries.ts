import { gql } from '@shopify/hydrogen';

export const COLLECTION_FIELDS_FRAGMENT = gql(
  `#graphql
  fragment CollectionFields on Collection {
    id
    handle
    title
    description
    image {
        url
        altText
        width
        height
    }
    updatedAt
    seo {
      title
      description
    }
  }
`,
);

export const COLLECTIONS_QUERY = gql(
  `
    query Collections(
    $first: Int!
    $country: CountryCode
    $language: LanguageCode
    ) @inContext(country: $country, language: $language){
    collections(first: $first, sortKey: TITLE){
        edges {
        node {
          ...CollectionFields
          products(first: 1) {
            edges {
              node {
                id
                featuredImage {
                  url
                  altText
                  width
                  height
                }
              }
            }
          }
        }
      }
    } 
    }
    `,
  [COLLECTION_FIELDS_FRAGMENT],
);
