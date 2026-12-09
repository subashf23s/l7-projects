import { cn } from 'cn';
import { ComponentProps } from 'react';

export default function Page({ className, ...props }: ComponentProps<'main'>) {
  return <main className={cn('pt-15 min-h-dvh', className)} {...props} />;
}
