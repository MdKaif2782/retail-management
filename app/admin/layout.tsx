import type React from "react"
import { AdminSidebar } from "@/components/layout/admin-sidebar"
import { AdminHeader } from "@/components/layout/admin-header"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <div className="hidden md:block fixed h-full w-64">
        <AdminSidebar />
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-64">
        <main className="flex-1 overflow-auto">
          <div className="h-full flex flex-col">
            {/* Mobile sidebar */}
            <div className="md:hidden absolute top-0 left-0 z-40">
              <AdminSidebar />
            </div>

            {/* Content container */}
            <div className="flex-1 container mx-auto p-4 md:p-6">
              <AdminHeader />
              <div className="pt-0 md:pt-0">
                {children}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
