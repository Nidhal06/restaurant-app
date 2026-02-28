"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AuthProvider, useAuth } from "@/lib/firebase/auth";
import AdminSidebar from "@/components/layout/AdminSidebar";
import Spinner from "@/components/ui/Spinner";
import { Toaster } from "@/components/ui/Toast";

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, loading, isAdmin } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;
    // Allow login page without auth
    if (pathname === "/admin/login") return;
    if (!user || !isAdmin) {
      router.replace("/admin/login");
    }
  }, [user, loading, isAdmin, pathname, router]);

  // Login page — no sidebar
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner className="h-10 w-10" />
      </div>
    );
  }

  if (!user || !isAdmin) return null;

  return (
    <div className="flex h-screen bg-stone-50">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8">{children}</main>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <Toaster />
      <AdminGuard>{children}</AdminGuard>
    </AuthProvider>
  );
}
