"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";

interface KeyboardShortcut {
  keys: string[];
  description: string;
}

const shortcuts: KeyboardShortcut[] = [
  { keys: ["⌘", "K"], description: "Focus input" },
  { keys: ["Esc"], description: "Stop generation" },
  { keys: ["⌘", "/"], description: "Toggle sidebar" },
  { keys: ["⌘", "?"], description: "Show keyboard shortcuts" },
];

export function KeyboardShortcutsHelp() {
  const [isOpen, setIsOpen] = useState(false);

  useKeyboardShortcuts([
    {
      key: "?",
      metaKey: true,
      description: "Show keyboard shortcuts",
      action: () => setIsOpen(true),
    },
  ]);

  return (
    <AlertDialog onOpenChange={setIsOpen} open={isOpen}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle>Keyboard Shortcuts</AlertDialogTitle>
          <AlertDialogDescription>
            Improve your workflow with these keyboard shortcuts
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="space-y-4">
          {shortcuts.map((shortcut, index) => (
            <div
              className="flex items-center justify-between"
              key={index}
            >
              <span className="text-sm text-muted-foreground">
                {shortcut.description}
              </span>
              <div className="flex gap-1">
                {shortcut.keys.map((key, keyIndex) => (
                  <kbd
                    className="rounded border border-border bg-muted px-2 py-1 font-mono text-xs"
                    key={keyIndex}
                  >
                    {key}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}