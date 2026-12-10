import { ComponentProps } from 'react';
import Container from '../ui/container';

export default function Footer({}: ComponentProps<'footer'>) {
  return (
    <footer className='border-t border-t-gray-200'>
      <Container className='py-4'>
        <h2 className='text-center text-sm text-gray-500'>
          All rights reserved.
        </h2>
      </Container>
    </footer>
  );
}
