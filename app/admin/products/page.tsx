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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Search } from "lucide-react"

interface Product {
  id: string
  productName: string
  companyId: string
  companyName: string
  size: string
  stock: number
  createdAt: string
}

interface Company {
  id: string
  companyName: string
}

export default function ProductsPage() {
  // Mock companies data - will be fetched from API
  const [companies] = useState<Company[]>([
    { id: "1", companyName: "ABC Suppliers Ltd" },
    { id: "2", companyName: "Global Trade Co" },
    { id: "3", companyName: "Premium Products Inc" },
  ])

  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      productName: "Premium Rice",
      companyId: "1",
      companyName: "ABC Suppliers Ltd",
      size: "25kg",
      stock: 150,
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      productName: "Wheat Flour",
      companyId: "2",
      companyName: "Global Trade Co",
      size: "10kg",
      stock: 200,
      createdAt: "2024-01-20",
    },
    {
      id: "3",
      productName: "Cooking Oil",
      companyId: "3",
      companyName: "Premium Products Inc",
      size: "5L",
      stock: 75,
      createdAt: "2024-02-01",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [formData, setFormData] = useState({
    productName: "",
    companyId: "",
    size: "",
    stock: 0,
  })

  const filteredProducts = products.filter(
    (product) =>
      product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.size.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const selectedCompany = companies.find((c) => c.id === formData.companyId)
    if (!selectedCompany) return

    if (editingProduct) {
      // Update existing product
      setProducts(
        products.map((product) =>
          product.id === editingProduct.id
            ? { ...product, ...formData, companyName: selectedCompany.companyName }
            : product,
        ),
      )
    } else {
      // Add new product
      const newProduct: Product = {
        id: Date.now().toString(),
        ...formData,
        companyName: selectedCompany.companyName,
        createdAt: new Date().toISOString().split("T")[0],
      }
      setProducts([...products, newProduct])
    }

    setIsDialogOpen(false)
    setEditingProduct(null)
    setFormData({ productName: "", companyId: "", size: "", stock: 0 })
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      productName: product.productName,
      companyId: product.companyId,
      size: product.size,
      stock: product.stock,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setProducts(products.filter((product) => product.id !== id))
  }

  const openAddDialog = () => {
    setEditingProduct(null)
    setFormData({ productName: "", companyId: "", size: "", stock: 0 })
    setIsDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Products Management</h1>
          <p className="text-muted-foreground">Manage inventory and product catalog</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAddDialog}>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
              <DialogDescription>
                {editingProduct ? "Update product information" : "Enter the details for the new product"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="productName">Product Name</Label>
                  <Input
                    id="productName"
                    value={formData.productName}
                    onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                    placeholder="Enter product name"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="companyId">Company</Label>
                  <Select
                    value={formData.companyId}
                    onValueChange={(value) => setFormData({ ...formData, companyId: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select company" />
                    </SelectTrigger>
                    <SelectContent>
                      {companies.map((company) => (
                        <SelectItem key={company.id} value={company.id}>
                          {company.companyName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="size">Size</Label>
                  <Input
                    id="size"
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    placeholder="e.g., 25kg, 5L, 500g"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="stock">Stock Quantity</Label>
                  <Input
                    id="stock"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number.parseInt(e.target.value) || 0 })}
                    placeholder="Enter stock quantity"
                    min="0"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">{editingProduct ? "Update Product" : "Add Product"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Search</CardTitle>
          <CardDescription>Search products by name, company, or size</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Products ({filteredProducts.length})</CardTitle>
          <CardDescription>View and manage product inventory</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.productName}</TableCell>
                  <TableCell>{product.companyName}</TableCell>
                  <TableCell>{product.size}</TableCell>
                  <TableCell>
                    <span className={`font-medium ${product.stock < 50 ? "text-destructive" : "text-foreground"}`}>
                      {product.stock}
                    </span>
                  </TableCell>
                  <TableCell>{new Date(product.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(product)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(product.id)}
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

      <Card>
        <CardHeader>
          <CardTitle>API Integration Ready</CardTitle>
          <CardDescription>This page is ready for backend integration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground space-y-2">
            <p>
              <strong>Endpoints needed:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>GET /api/products - Fetch all products with search/filter</li>
              <li>POST /api/products - Create new product</li>
              <li>PUT /api/products/:id - Update product</li>
              <li>DELETE /api/products/:id - Delete product</li>
              <li>GET /api/companies - Fetch companies for dropdown</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
