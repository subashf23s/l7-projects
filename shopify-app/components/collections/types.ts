import type { Image, SEO } from '@/lib/types';
export interface Collection {
  description: string;
  handle: string;
  id?: string;
  image?: Image | null;
  path: string;
  seo: SEO;
  title: string;
  updatedAt?: string;
}

// export interface CollectionWithThumbnail extends Collection {
//   thumbnail: Image | null;
//   thumbnailProductId: string | null;
// }
