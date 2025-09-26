"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2 } from "lucide-react"

interface Shop {
  id: string
  shopName: string
  owner: string
  address: string
  phone: string
  totalSupplied: number
  paid: number
  due: number
}

export default function ShopsPage() {
  const [shops, setShops] = useState<Shop[]>([
    {
      id: "1",
      shopName: "Corner Store",
      owner: "John Smith",
      address: "123 Main St, City",
      phone: "+1 234-567-8900",
      totalSupplied: 15000,
      paid: 12000,
      due: 3000,
    },
    {
      id: "2",
      shopName: "Downtown Market",
      owner: "Sarah Johnson",
      address: "456 Oak Ave, City",
      phone: "+1 234-567-8901",
      totalSupplied: 25000,
      paid: 20000,
      due: 5000,
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingShop, setEditingShop] = useState<Shop | null>(null)
  const [formData, setFormData] = useState({
    shopName: "",
    owner: "",
    address: "",
    phone: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingShop) {
      // Update existing shop
      setShops(shops.map((shop) => (shop.id === editingShop.id ? { ...shop, ...formData } : shop)))
    } else {
      // Add new shop
      const newShop: Shop = {
        id: Date.now().toString(),
        ...formData,
        totalSupplied: 0,
        paid: 0,
        due: 0,
      }
      setShops([...shops, newShop])
    }

    setIsDialogOpen(false)
    setEditingShop(null)
    setFormData({ shopName: "", owner: "", address: "", phone: "" })
  }

  const handleEdit = (shop: Shop) => {
    setEditingShop(shop)
    setFormData({
      shopName: shop.shopName,
      owner: shop.owner,
      address: shop.address,
      phone: shop.phone,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setShops(shops.filter((shop) => shop.id !== id))
  }

  const openAddDialog = () => {
    setEditingShop(null)
    setFormData({ shopName: "", owner: "", address: "", phone: "" })
    setIsDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Shops Management</h1>
          <p className="text-muted-foreground">Manage your client shops and track their accounts</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAddDialog}>
              <Plus className="mr-2 h-4 w-4" />
              Add Shop
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingShop ? "Edit Shop" : "Add New Shop"}</DialogTitle>
              <DialogDescription>
                {editingShop ? "Update shop information" : "Enter the details for the new shop"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="shopName">Shop Name</Label>
                  <Input
                    id="shopName"
                    value={formData.shopName}
                    onChange={(e) => setFormData({ ...formData, shopName: e.target.value })}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="owner">Owner</Label>
                  <Input
                    id="owner"
                    value={formData.owner}
                    onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">{editingShop ? "Update Shop" : "Add Shop"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Shops</CardTitle>
          <CardDescription>View and manage all registered shops</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shop Name</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead className="text-right">Total Supplied</TableHead>
                <TableHead className="text-right">Paid</TableHead>
                <TableHead className="text-right">Due</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shops.map((shop) => (
                <TableRow key={shop.id}>
                  <TableCell className="font-medium">{shop.shopName}</TableCell>
                  <TableCell>{shop.owner}</TableCell>
                  <TableCell>{shop.address}</TableCell>
                  <TableCell>{shop.phone}</TableCell>
                  <TableCell className="text-right">৳{shop.totalSupplied.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-green-600">৳{shop.paid.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-red-600">৳{shop.due.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(shop)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(shop.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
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
