"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  Users,
  Settings,
  Store,
  Building2,
  Package,
  ShoppingCart,
  Truck,
  CreditCard,
  RotateCcw,
  Receipt,
  BarChart3,
  LogOut,
  Menu,
  X,
} from "lucide-react"

const adminNavigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Staff Management",
    href: "/admin/staff",
    icon: Users,
  },
  {
    name: "Shops Management",
    href: "/admin/shops",
    icon: Store,
  },
  {
    name: "Companies",
    href: "/admin/companies",
    icon: Building2,
  },
  {
    name: "Products",
    href: "/admin/products",
    icon: Package,
  },
  {
    name: "Sales",
    href: "/admin/sales",
    icon: ShoppingCart,
  },
  {
    name: "Deliveries",
    href: "/admin/deliveries",
    icon: Truck,
  },
  {
    name: "Due Payments",
    href: "/admin/due-payments",
    icon: CreditCard,
  },
  {
    name: "Returns",
    href: "/admin/returns",
    icon: RotateCcw,
  },
  {
    name: "Expenses",
    href: "/admin/expenses",
    icon: Receipt,
  },
  {
    name: "Reports",
    href: "/admin/reports",
    icon: BarChart3,
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
]

const staffNavigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Deliveries",
    href: "/admin/deliveries",
    icon: Truck,
  },
  {
    name: "Due Payments",
    href: "/admin/due-payments",
    icon: CreditCard,
  },
  {
    name: "Returns",
    href: "/admin/returns",
    icon: RotateCcw,
  },
]

interface AdminSidebarProps {
  className?: string
}

export function AdminSidebar({ className }: AdminSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [userRole, setUserRole] = useState<string>("")
  const [username, setUsername] = useState<string>("")
  const [isOpen, setIsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Detect mobile screen
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      // On desktop, sidebar is always open by default
      if (!mobile) {
        setIsOpen(true)
      } else {
        setIsOpen(false)
      }
    }

    checkScreenSize()
    window.addEventListener("resize", checkScreenSize)
    return () => window.removeEventListener("resize", checkScreenSize)
  }, [])

  useEffect(() => {
    const role = localStorage.getItem("userRole") || ""
    const user = localStorage.getItem("username") || ""
    setUserRole(role)
    setUsername(user)

    if (!role) {
      router.push("/login")
    }
  }, [router])

  // Auto-close sidebar on mobile when route changes
  useEffect(() => {
    if (isMobile) {
      setIsOpen(false)
    }
  }, [pathname, isMobile])

  const handleLogout = () => {
    localStorage.removeItem("userRole")
    localStorage.removeItem("username")
    router.push("/login")
  }

  const toggleSidebar = () => {
    setIsOpen(!isOpen)
  }

  const navigation = userRole === "admin" ? adminNavigation : staffNavigation

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && isMobile && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "fixed top-4 left-4 z-50 md:hidden",
          "bg-background border border-border"
        )}
        onClick={toggleSidebar}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Sidebar */}
      <div
        className={cn(
          "flex flex-col bg-card border-r border-border",
          "fixed md:relative inset-y-0 left-0 z-40",
          "w-64 transform transition-transform duration-300 ease-in-out",
          "md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          className
        )}
      >
        <div className="p-6 border-b border-border">
          <h1 className="text-xl font-bold text-foreground">
            {userRole === "admin" ? "Admin Panel" : "Staff Panel"}
          </h1>
          <p className="text-sm text-muted-foreground">Welcome, {username}</p>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.name} href={item.href} onClick={() => isMobile && setIsOpen(false)}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start transition-colors",
                    isActive && "bg-secondary font-medium"
                  )}
                >
                  <item.icon className="mr-3 h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{item.name}</span>
                </Button>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-muted-foreground"
            onClick={handleLogout}
          >
            <LogOut className="mr-3 h-4 w-4 flex-shrink-0" />
            <span className="truncate">Logout</span>
          </Button>
        </div>
      </div>
    </>
  )
}