'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, BarChart3 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Dashboard' },
    { href: '/add-skill', label: 'Add Skill' },
    { href: '/profile', label: 'Profile' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="bg-card shadow-card sticky top-0 z-50 border-b border-border backdrop-blur-lg bg-card/95 animate-bounce-in-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center space-x-2 group touch-manipulation animate-roll-in">
            <div className="bg-primary p-1.5 sm:p-2 rounded-lg group-hover:bg-accent transition-all duration-300 hover-rubber-band animate-neon-pulse">
              <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6 text-white group-hover:animate-spin" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors hover-wiggle">SkillBoard</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center space-x-1">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 animate-light-speed-in hover-jello ${
                    isActive(link.href)
                      ? 'bg-primary text-white shadow-lg scale-105 animate-heartbeat'
                      : 'text-foreground hover:bg-primary/10 hover:text-primary hover:scale-110'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="animate-zoom-in-rotate stagger-4 hover-flip">
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-foreground hover:bg-primary/10 transition-fast min-h-[44px] min-w-[44px] flex items-center justify-center touch-manipulation"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-3 space-y-1 border-t border-border slide-in-right">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-fast min-h-[44px] flex items-center touch-manipulation ${
                  isActive(link.href)
                    ? 'bg-primary text-white'
                    : 'text-foreground hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
