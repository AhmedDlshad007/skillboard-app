'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export const useKeyboardShortcuts = () => {
  const router = useRouter();

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Ignore if user is typing in an input/textarea
      const target = event.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      // Ctrl/Cmd + K - Focus search (if implemented)
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        const searchInput = document.querySelector<HTMLInputElement>('input[type="text"][placeholder*="Search"]');
        searchInput?.focus();
      }

      // Ctrl/Cmd + N - New skill
      if ((event.ctrlKey || event.metaKey) && event.key === 'n') {
        event.preventDefault();
        router.push('/add-skill');
      }

      // Ctrl/Cmd + H - Go home/dashboard
      if ((event.ctrlKey || event.metaKey) && event.key === 'h') {
        event.preventDefault();
        router.push('/');
      }

      // Ctrl/Cmd + P - Go to profile
      if ((event.ctrlKey || event.metaKey) && event.key === 'p') {
        event.preventDefault();
        router.push('/profile');
      }

      // Escape - Close modals (handled by individual components)
      if (event.key === 'Escape') {
        // Trigger escape event for modals
        const escapeEvent = new CustomEvent('escape-pressed');
        document.dispatchEvent(escapeEvent);
      }
    };

    document.addEventListener('keydown', handleKeyPress);

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [router]);
};
