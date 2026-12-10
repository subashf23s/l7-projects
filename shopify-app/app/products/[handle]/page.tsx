import { ProductDetailSkeleton } from '@/components/product-detail/product-detail-section';
import Container from '@/components/ui/container';
import Page from '@/components/ui/page';
import { Sections } from '@/components/ui/sections';
import { getProduct } from '@/lib/api';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

export default function ProductPage({
  params,
  searchParams,
}: PageProps<'/products/[handle]'>) {
  return (
    <Page className=''>
      <Container className='bg-background'>
        <Sections>
          <Suspense fallback={<ProductDetailSkeleton />}>
            <ProductPageContent params={params} searchParams={searchParams} />
          </Suspense>
        </Sections>
      </Container>
    </Page>
  );
}

async function ProductPageContent({
  params,
  searchParams,
}: Pick<PageProps<'/products/[handle]'>, 'params' | 'searchParams'>) {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) notFound();

  return (
    <>
      <Suspense fallback={null}>
        <pre>{JSON.stringify(product)}</pre>
      </Suspense>
    </>
  );
}
