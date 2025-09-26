"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    // Check if user is already logged in
    const userRole = localStorage.getItem("userRole")
    if (userRole) {
      router.push("/admin")
    }
  }, [router])

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center space-y-6 mb-12">
          <h1 className="text-4xl font-bold text-foreground">Business Management App</h1>
          <p className="text-lg text-muted-foreground">Manage your business operations efficiently</p>
        </div>

        <div className="grid md:grid-cols-1 gap-6 max-w-md mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Access Dashboard</CardTitle>
              <CardDescription>Login to access your business management tools</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/login">
                <Button className="w-full">Login to Dashboard</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
