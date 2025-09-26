"use client"

import { TableCell } from "@/components/ui/table"

import { TableBody } from "@/components/ui/table"

import { TableHead } from "@/components/ui/table"

import { TableRow } from "@/components/ui/table"

import { TableHeader } from "@/components/ui/table"

import { Table } from "@/components/ui/table"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Plus, CheckCircle, RotateCcw } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface Return {
  id: string
  shopName: string
  productName: string
  quantity: number
  reason: string
  status: "pending" | "replaced"
  dateCreated: string
  dateReplaced?: string
}

export default function ReturnsPage() {
  const [returns, setReturns] = useState<Return[]>([
    {
      id: "1",
      shopName: "Corner Store",
      productName: "Product A - Large",
      quantity: 5,
      reason: "Damaged during transport",
      status: "pending",
      dateCreated: "2024-01-15",
    },
    {
      id: "2",
      shopName: "Downtown Market",
      productName: "Product B - Medium",
      quantity: 2,
      reason: "Wrong size delivered",
      status: "replaced",
      dateCreated: "2024-01-12",
      dateReplaced: "2024-01-14",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    shopName: "",
    productName: "",
    quantity: "",
    reason: "",
  })

  // Mock data for dropdowns
  const shops = ["Corner Store", "Downtown Market", "City Plaza", "Mall Store"]
  const products = [
    "Product A - Large",
    "Product A - Medium",
    "Product B - Large",
    "Product B - Medium",
    "Product C - Small",
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newReturn: Return = {
      id: Date.now().toString(),
      shopName: formData.shopName,
      productName: formData.productName,
      quantity: Number(formData.quantity),
      reason: formData.reason,
      status: "pending",
      dateCreated: new Date().toISOString().split("T")[0],
    }

    setReturns([newReturn, ...returns])
    setIsDialogOpen(false)
    setFormData({ shopName: "", productName: "", quantity: "", reason: "" })
  }

  const handleMarkReplaced = (id: string) => {
    setReturns(
      returns.map((returnItem) =>
        returnItem.id === id
          ? {
              ...returnItem,
              status: "replaced" as const,
              dateReplaced: new Date().toISOString().split("T")[0],
            }
          : returnItem,
      ),
    )
  }

  const pendingReturns = returns.filter((r) => r.status === "pending").length
  const replacedReturns = returns.filter((r) => r.status === "replaced").length

  const userRole = typeof window !== "undefined" ? localStorage.getItem("userRole") : null
  const isStaff = userRole === "staff"

  if (isStaff) {
    return (
      <div className="space-y-4 p-4">
        {/* Simple header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Returns</h1>
          <p className="text-muted-foreground">Handle product returns</p>
        </div>

        {/* Simple stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="text-center bg-orange-50 border-orange-200">
            <CardContent className="p-4">
              <RotateCcw className="h-8 w-8 mx-auto mb-2 text-orange-500" />
              <p className="text-2xl font-bold text-orange-600">{pendingReturns}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card className="text-center bg-green-50 border-green-200">
            <CardContent className="p-4">
              <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
              <p className="text-2xl font-bold text-green-600">{replacedReturns}</p>
              <p className="text-sm text-muted-foreground">Replaced</p>
            </CardContent>
          </Card>
        </div>

        {/* Add return button */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full h-12 text-lg">
              <Plus className="mr-2 h-5 w-5" />
              Add New Return
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[90vw] mx-4">
            <DialogHeader>
              <DialogTitle className="text-xl">Add New Return</DialogTitle>
              <DialogDescription className="text-lg">Record a product return for replacement</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-6 py-4">
                <div>
                  <Label htmlFor="shopName" className="text-lg">
                    Shop
                  </Label>
                  <Select
                    value={formData.shopName}
                    onValueChange={(value) => setFormData({ ...formData, shopName: value })}
                  >
                    <SelectTrigger className="h-12 text-lg mt-2">
                      <SelectValue placeholder="Select shop" />
                    </SelectTrigger>
                    <SelectContent>
                      {shops.map((shop) => (
                        <SelectItem key={shop} value={shop} className="text-lg">
                          {shop}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="productName" className="text-lg">
                    Product
                  </Label>
                  <Select
                    value={formData.productName}
                    onValueChange={(value) => setFormData({ ...formData, productName: value })}
                  >
                    <SelectTrigger className="h-12 text-lg mt-2">
                      <SelectValue placeholder="Select product" />
                    </SelectTrigger>
                    <SelectContent>
                      {products.map((product) => (
                        <SelectItem key={product} value={product} className="text-lg">
                          {product}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="quantity" className="text-lg">
                    Quantity
                  </Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="h-12 text-lg mt-2"
                    placeholder="Enter quantity"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="reason" className="text-lg">
                    Reason for Return
                  </Label>
                  <Textarea
                    id="reason"
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    placeholder="Describe the reason for return..."
                    className="min-h-20 text-lg mt-2"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full h-12 text-lg">
                  Add Return
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Simple return cards */}
        <div className="space-y-4">
          {returns.map((returnItem) => (
            <Card key={returnItem.id} className="border-2">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{returnItem.shopName}</h3>
                    <p className="text-muted-foreground">{returnItem.productName}</p>
                    <p className="text-sm text-muted-foreground">Qty: {returnItem.quantity}</p>
                  </div>
                  <Badge variant={returnItem.status === "replaced" ? "default" : "secondary"} className="text-sm">
                    {returnItem.status === "replaced" ? "Replaced" : "Pending"}
                  </Badge>
                </div>

                <div className="bg-muted p-3 rounded mb-4">
                  <p className="text-sm font-medium">Reason:</p>
                  <p className="text-sm">{returnItem.reason}</p>
                </div>

                <div className="flex justify-between items-center text-sm text-muted-foreground mb-4">
                  <span>Created: {returnItem.dateCreated}</span>
                  {returnItem.dateReplaced && <span>Replaced: {returnItem.dateReplaced}</span>}
                </div>

                {returnItem.status === "pending" && (
                  <Button
                    onClick={() => handleMarkReplaced(returnItem.id)}
                    className="w-full h-12 text-lg bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Mark as Replaced
                  </Button>
                )}

                {returnItem.status === "replaced" && (
                  <div className="w-full h-12 flex items-center justify-center bg-green-100 rounded text-green-700 font-medium">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Replacement Complete
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Returns Management</h1>
          <p className="text-muted-foreground">Track product returns and replacements</p>
        </div>
        <div className="flex gap-4">
          <Card className="w-48">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-orange-600">{pendingReturns}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="w-48">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Replaced</p>
                <p className="text-2xl font-bold text-green-600">{replacedReturns}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div></div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Return
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Return</DialogTitle>
              <DialogDescription>Record a new product return for replacement</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="shopName">Shop</Label>
                  <Select
                    value={formData.shopName}
                    onValueChange={(value) => setFormData({ ...formData, shopName: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select shop" />
                    </SelectTrigger>
                    <SelectContent>
                      {shops.map((shop) => (
                        <SelectItem key={shop} value={shop}>
                          {shop}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="productName">Product</Label>
                  <Select
                    value={formData.productName}
                    onValueChange={(value) => setFormData({ ...formData, productName: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select product" />
                    </SelectTrigger>
                    <SelectContent>
                      {products.map((product) => (
                        <SelectItem key={product} value={product}>
                          {product}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="reason">Reason for Return</Label>
                  <Textarea
                    id="reason"
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    placeholder="Describe the reason for return..."
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Add Return</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Returns</CardTitle>
          <CardDescription>Track and manage product returns and replacements</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shop</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date Created</TableHead>
                <TableHead>Date Replaced</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {returns.map((returnItem) => (
                <TableRow key={returnItem.id}>
                  <TableCell className="font-medium">{returnItem.shopName}</TableCell>
                  <TableCell>{returnItem.productName}</TableCell>
                  <TableCell>{returnItem.quantity}</TableCell>
                  <TableCell className="max-w-xs truncate">{returnItem.reason}</TableCell>
                  <TableCell>
                    <Badge variant={returnItem.status === "replaced" ? "default" : "secondary"}>
                      {returnItem.status === "replaced" ? "Replaced" : "Pending"}
                    </Badge>
                  </TableCell>
                  <TableCell>{returnItem.dateCreated}</TableCell>
                  <TableCell>{returnItem.dateReplaced || "-"}</TableCell>
                  <TableCell className="text-right">
                    {returnItem.status === "pending" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleMarkReplaced(returnItem.id)}
                        className="text-green-600 hover:text-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Mark Replaced
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
