import { auth } from "@/lib/auth";
import AdminSidebar from "@/components/layout/AdminSidebar";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  // No session → render children only (proxy.ts handles redirect for non-login routes)
  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-black">
      <AdminSidebar />
      {/* pt-12 on mobile = space for fixed top bar · pb-16 = space for fixed bottom nav */}
      <main className="flex-1 overflow-auto pt-12 pb-16 md:pt-0 md:pb-0">
        {children}
      </main>
    </div>
  );
}
