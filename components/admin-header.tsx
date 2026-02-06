"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

type AdminHeaderProps = {
  userEmail?: string | null;
};

export function AdminHeader({ userEmail }: AdminHeaderProps) {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-6 text-sm text-slate-300">
          <Link href="/admin/dashboard" className="font-semibold text-white">
            Admin
          </Link>
          <Link href="/admin/richieste" className="hover:text-white">
            Richieste
          </Link>
          <Link href="/admin/impostazioni" className="hover:text-white">
            Impostazioni
          </Link>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span>{userEmail}</span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
          >
            Esci
          </Button>
        </div>
      </div>
    </header>
  );
}
