import { ComponentPropsWithRef } from 'react';
import { cn } from 'cn';

export default function Container({
  className,
  ...props
}: ComponentPropsWithRef<'section'>) {
  return <section className={cn('px-10', className)} {...props} />;
}
