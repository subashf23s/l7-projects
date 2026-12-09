import { ComponentProps } from 'react';
import Container from '../ui/container';

export default function Footer({}: ComponentProps<'footer'>) {
  return (
    <footer className='border-t border-t-gray-200'>
      <Container className='py-4'>
        <h2>THis is footer</h2>
      </Container>
    </footer>
  );
}
