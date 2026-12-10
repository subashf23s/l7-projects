import { gql } from '@shopify/hydrogen';

export const PRODUCT_QUERY = gql(`
    query Prouduct($handle:String!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
        product(handle: $handle) {
            id
            title
            descriptionHtml
            featuredImage {
                url
                altText
                width
                height
            }
            priceRange {
                minVariantPrice {
                    amount
                    currencyCode
                }
            }
            variants(first: 10) {
                nodes {
                    id
                    title
                    availableForSale
                    price {
                        amount
                        currencyCode
                    }
                }
            }
        }
    }
    `);
