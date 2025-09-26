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

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [userRole, setUserRole] = useState<string>("")
  const [username, setUsername] = useState<string>("")

  useEffect(() => {
    const role = localStorage.getItem("userRole") || ""
    const user = localStorage.getItem("username") || ""
    setUserRole(role)
    setUsername(user)

    // Redirect to login if no role
    if (!role) {
      router.push("/login")
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("userRole")
    localStorage.removeItem("username")
    router.push("/login")
  }

  const navigation = userRole === "admin" ? adminNavigation : staffNavigation

  return (
    <div className="w-64 bg-card border-r border-border flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold text-foreground">{userRole === "admin" ? "Admin Panel" : "Staff Panel"}</h1>
        <p className="text-sm text-muted-foreground">Welcome, {username}</p>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={cn("w-full justify-start", isActive && "bg-secondary")}
              >
                <item.icon className="mr-3 h-4 w-4" />
                {item.name}
              </Button>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <Button variant="ghost" className="w-full justify-start text-muted-foreground" onClick={handleLogout}>
          <LogOut className="mr-3 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  )
}
