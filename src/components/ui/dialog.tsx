"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./icon";

interface Props {
  id?: string;
  className?: string;
  label: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function Dialog({ id, className, label, open, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} id={id} className={className} aria-label={label} onClose={onClose}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) {
          event.currentTarget.close();
        }
      }}>
      {children}
    </dialog>
  );
}

export function CloseButton({ className = "round closebtn", label = "Close" }: {
  className?: string;
  label?: string;
}) {
  return (
    <button type="button" className={className} onClick={event => event.currentTarget.closest("dialog")?.close()} aria-label={label}>
      <Icon name="close" />
    </button>
  );
}
