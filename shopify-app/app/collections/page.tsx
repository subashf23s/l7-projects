import { CollectionCard } from '@/components/collections/collection-card';
import Container from '@/components/ui/container';
import Page from '@/components/ui/page';
import { Sections } from '@/components/ui/sections';
import { getAllCollections } from '@/lib/collections';

export default async function CollectionsPage() {
  const collections = await getAllCollections();
  const viewCollectionLabel = 'View this collection';
  console.log('ALL COLLECTIONS', collections);
  return (
    <Page className='md:pt-20'>
      <Container>
        <Sections className='gap-5'>
          <h1 className='text-3xl sm:text-4xl md:text-5xl'>Collections</h1>

          {collections.length > 0 ? (
            <div className='grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4'>
              {collections.map((collection) => (
                <CollectionCard
                  key={collection.handle}
                  collection={collection}
                  viewCollectionLabel={viewCollectionLabel}
                />
              ))}
            </div>
          ) : (
            <p className='text-muted-foreground'>No collections found.</p>
          )}
        </Sections>
      </Container>
    </Page>
  );
}
