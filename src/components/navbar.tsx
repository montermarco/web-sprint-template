'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ModeToggle } from './mode-toggle';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const serviciosItems = [
    { name: 'Digital Twins', href: '/servicios/digital-twins' },
    { name: 'Web', href: '/servicios/web' },
    { name: 'Agentes AI', href: '/servicios/agentes-ai' },
    { name: 'WhatsApp Business', href: '/servicios/whatsapp' },
  ];

  return (
    <nav className='bg-background border-b border-border sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* Logo */}
          <div className='flex-shrink-0'>
            <Link href='/' className='text-xl font-bold text-foreground'>
              Company Logo
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:block'>
            <div className='ml-10 flex items-baseline space-x-8'>
              <Link
                href='/'
                className='text-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium'
              >
                Inicio
              </Link>

              {/* Servicios Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant='ghost'
                    className='text-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium flex items-center gap-1'
                  >
                    Servicios
                    <ChevronDown className='h-4 w-4' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='start' className='w-48'>
                  {serviciosItems.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link href={item.href} className='w-full cursor-pointer'>
                        {item.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link
                href='/acerca'
                className='text-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium'
              >
                Acerca de
              </Link>
              <Link
                href='/blog'
                className='text-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium'
              >
                Blog
              </Link>
              
              <Link
                href='/contacto'
                className='text-foreground hover:text-primary transition-colors duration-200 px-3 py-2 text-sm font-medium'
              >
                Contacto
              </Link>
            </div>
          </div>
          {/* Mobile menu button */}
          <div className='md:hidden'>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => setIsOpen(!isOpen)}
              className='text-foreground hover:text-primary'
            >
              {isOpen ? (
                <X className='h-6 w-6' />
              ) : (
                <Menu className='h-6 w-6' />
              )}
            </Button>
          </div>
          <ModeToggle />
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className='md:hidden'>
            <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border'>
              <Link
                href='/'
                className='text-foreground hover:text-primary hover:bg-accent block px-3 py-2 text-base font-medium transition-colors duration-200'
                onClick={() => setIsOpen(false)}
              >
                Inicio
              </Link>

              {/* Mobile Servicios Section */}
              <div className='px-3 py-2'>
                <div className='text-foreground text-base font-medium mb-2'>
                  Servicios
                </div>
                <div className='pl-4 space-y-1'>
                  {serviciosItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className='text-muted-foreground hover:text-primary hover:bg-accent block px-3 py-2 text-sm transition-colors duration-200'
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href='/acerca'
                className='text-foreground hover:text-primary hover:bg-accent block px-3 py-2 text-base font-medium transition-colors duration-200'
                onClick={() => setIsOpen(false)}
              >
                Acerca de
              </Link>

              <Link
                href='/blog'
                className='text-foreground hover:text-primary hover:bg-accent block px-3 py-2 text-base font-medium transition-colors duration-200'
                onClick={() => setIsOpen(false)}
              >
                Blog
              </Link>

              <Link
                href='/contacto'
                className='text-foreground hover:text-primary hover:bg-accent block px-3 py-2 text-base font-medium transition-colors duration-200'
                onClick={() => setIsOpen(false)}
              >
                Contacto
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
