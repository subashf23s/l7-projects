import { cn } from 'cn';
import Link from 'next/link';
import Image from 'next/image';
// import { CollectionWithThumbnail } from './types';
import { ImagePlaceholder } from '../ui/image-placeholder';
import { Collection } from './types';

export interface CollectionCardProps {
  className?: string;
  collection: Collection;
  viewCollectionLabel: string;
}

export function CollectionCard({
  className,
  collection,
  viewCollectionLabel,
}: CollectionCardProps) {
  const { handle, image, title } = collection;

  return (
    <Link
      aria-label={`${viewCollectionLabel}: ${title}`}
      className={cn(
        'flex flex-col h-full overflow-hidden border border-gray-200 p-4',
        className,
      )}
      href={`/collections/${handle}`}
    >
      <div
        data-slot='collection-card-image'
        className='relative aspect-square overflow-hidden'
      >
        {image ? (
          <Image
            alt={image.altText || title}
            className='object-cover'
            fill
            sizes='100vw'
            src={image.url}
          />
        ) : (
          <ImagePlaceholder className='size-full' />
        )}
      </div>
      <h2
        data-slot='collection-card-title'
        className='py-2.5 text-sm font-medium text-foreground line-clamp-1'
      >
        {title}
      </h2>
    </Link>
  );
}
