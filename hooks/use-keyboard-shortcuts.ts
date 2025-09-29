import { useEffect } from "react";

export interface KeyboardShortcut {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  description: string;
  action: () => void;
  preventDefault?: boolean;
}

export function useKeyboardShortcuts(shortcuts: KeyboardShortcut[]) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      for (const shortcut of shortcuts) {
        const ctrlOrMeta = shortcut.ctrlKey || shortcut.metaKey;
        const matchesCtrlOrMeta =
          ctrlOrMeta === undefined ||
          event.ctrlKey === !!shortcut.ctrlKey ||
          event.metaKey === !!shortcut.metaKey;

        const matchesShift =
          shortcut.shiftKey === undefined ||
          event.shiftKey === !!shortcut.shiftKey;

        const matchesAlt =
          shortcut.altKey === undefined || event.altKey === !!shortcut.altKey;

        const matchesKey =
          event.key.toLowerCase() === shortcut.key.toLowerCase();

        if (matchesKey && matchesCtrlOrMeta && matchesShift && matchesAlt) {
          if (shortcut.preventDefault !== false) {
            event.preventDefault();
          }
          shortcut.action();
          break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shortcuts]);
}