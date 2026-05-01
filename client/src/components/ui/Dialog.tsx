"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

type DialogProps = React.ComponentProps<typeof DialogPrimitive.Root>;
type DialogTriggerProps = React.ComponentProps<typeof DialogPrimitive.Trigger>;
type DialogContentProps = React.ComponentProps<typeof DialogPrimitive.Content>;
type DialogHeaderProps = React.ComponentProps<"div">;
type DialogTitleProps = React.ComponentProps<typeof DialogPrimitive.Title>;
type DialogDescriptionProps = React.ComponentProps<
  typeof DialogPrimitive.Description
>;

export function Dialog(props: DialogProps) {
  return <DialogPrimitive.Root {...props} />;
}

export function DialogTrigger(props: DialogTriggerProps) {
  return <DialogPrimitive.Trigger {...props} />;
}

export function DialogHeader({ className = "", ...props }: DialogHeaderProps) {
  return <div className={`space-y-2 ${className}`.trim()} {...props} />;
}

export function DialogTitle(props: DialogTitleProps) {
  return <DialogPrimitive.Title {...props} />;
}

export function DialogDescription(props: DialogDescriptionProps) {
  return <DialogPrimitive.Description {...props} />;
}

export function DialogContent({
  className = "",
  children,
  ...props
}: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm" />
      <DialogPrimitive.Content
        className={`fixed left-1/2 top-1/2 z-50 w-[min(96vw,1100px)] -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] border border-white/10 bg-[#07111b] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.45)] outline-none ${className}`.trim()}
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-300/40 hover:text-cyan-200">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
