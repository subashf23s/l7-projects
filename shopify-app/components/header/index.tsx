import { ComponentProps } from 'react';
import Container from '../ui/container';

export default function Header({}: ComponentProps<'header'>) {
  return (
    <header className='border-b border-b-gray-200 h-15 fixed w-full bg-white z-10'>
      <Container className='py-4'>
        <h2>THis is header</h2>
      </Container>
    </header>
  );
}
