'use client';

import { useKeyboardShortcuts } from '@/lib/useKeyboardShortcuts';
import { ReactNode } from 'react';

export default function KeyboardShortcutsProvider({ children }: Readonly<{ children: ReactNode }>) {
  useKeyboardShortcuts();
  return <>{children}</>;
}
