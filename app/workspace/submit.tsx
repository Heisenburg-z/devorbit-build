"use client";
import { useFormStatus } from "react-dom";
import { ArrowRight } from "lucide-react";
export function AccountSubmit({ children }: { children: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} aria-busy={pending} className="button primary">{pending ? "Please wait…" : children} <ArrowRight size={17} aria-hidden /></button>;
}
