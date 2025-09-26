"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Plus, Minus, ShoppingCart, Calculator } from "lucide-react"

interface Shop {
  id: string
  shopName: string
  owner: string
}

interface Product {
  id: string
  productName: string
  companyName: string
  size: string
  stock: number
  price: number // Added for calculation
}

interface SaleItem {
  productId: string
  productName: string
  companyName: string
  size: string
  quantity: number
  price: number
  total: number
}

interface Sale {
  id: string
  shopId: string
  shopName: string
  items: SaleItem[]
  subtotal: number
  discount: number
  total: number
  paymentType: "cash" | "credit"
  paidAmount: number
  dueAmount: number
  deliveryStatus: "pending" | "delivered" | "received"
  createdAt: string
}

export default function SalesPage() {
  // Mock data - will be fetched from API
  const [shops] = useState<Shop[]>([
    { id: "1", shopName: "City Mart", owner: "John Doe" },
    { id: "2", shopName: "Village Store", owner: "Jane Smith" },
    { id: "3", shopName: "Corner Shop", owner: "Mike Johnson" },
  ])

  const [products] = useState<Product[]>([
    { id: "1", productName: "Premium Rice", companyName: "ABC Suppliers Ltd", size: "25kg", stock: 150, price: 1200 },
    { id: "2", productName: "Wheat Flour", companyName: "Global Trade Co", size: "10kg", stock: 200, price: 450 },
    { id: "3", productName: "Cooking Oil", companyName: "Premium Products Inc", size: "5L", stock: 75, price: 800 },
  ])

  const [sales, setSales] = useState<Sale[]>([])

  // Form state
  const [selectedShopId, setSelectedShopId] = useState("")
  const [saleItems, setSaleItems] = useState<SaleItem[]>([])
  const [discount, setDiscount] = useState(0)
  const [paymentType, setPaymentType] = useState<"cash" | "credit">("cash")
  const [paidAmount, setPaidAmount] = useState(0)
  const [deliveryStatus, setDeliveryStatus] = useState<"pending" | "delivered" | "received">("pending")

  // Calculations
  const subtotal = saleItems.reduce((sum, item) => sum + item.total, 0)
  const total = subtotal - discount
  const dueAmount = paymentType === "credit" ? total - paidAmount : 0

  const addProduct = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    if (!product) return

    const existingItem = saleItems.find((item) => item.productId === productId)
    if (existingItem) {
      setSaleItems(
        saleItems.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
            : item,
        ),
      )
    } else {
      const newItem: SaleItem = {
        productId: product.id,
        productName: product.productName,
        companyName: product.companyName,
        size: product.size,
        quantity: 1,
        price: product.price,
        total: product.price,
      }
      setSaleItems([...saleItems, newItem])
    }
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setSaleItems(saleItems.filter((item) => item.productId !== productId))
    } else {
      setSaleItems(
        saleItems.map((item) =>
          item.productId === productId ? { ...item, quantity, total: quantity * item.price } : item,
        ),
      )
    }
  }

  const removeItem = (productId: string) => {
    setSaleItems(saleItems.filter((item) => item.productId !== productId))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedShopId || saleItems.length === 0) return

    const selectedShop = shops.find((s) => s.id === selectedShopId)
    if (!selectedShop) return

    const newSale: Sale = {
      id: Date.now().toString(),
      shopId: selectedShopId,
      shopName: selectedShop.shopName,
      items: saleItems,
      subtotal,
      discount,
      total,
      paymentType,
      paidAmount: paymentType === "cash" ? total : paidAmount,
      dueAmount,
      deliveryStatus,
      createdAt: new Date().toISOString(),
    }

    setSales([...sales, newSale])

    // Reset form
    setSelectedShopId("")
    setSaleItems([])
    setDiscount(0)
    setPaymentType("cash")
    setPaidAmount(0)
    setDeliveryStatus("pending")

    alert("Sale created successfully!")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Sales & Delivery</h1>
        <p className="text-muted-foreground">Create new sales orders and manage deliveries</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Select Shop */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">
                1
              </span>
              Select Shop
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <Label htmlFor="shop">Shop</Label>
              <Select value={selectedShopId} onValueChange={setSelectedShopId} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select a shop" />
                </SelectTrigger>
                <SelectContent>
                  {shops.map((shop) => (
                    <SelectItem key={shop.id} value={shop.id}>
                      {shop.shopName} - {shop.owner}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Step 2: Add Products */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">
                2
              </span>
              Add Products
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label>Available Products</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {products.map((product) => (
                  <Button
                    key={product.id}
                    type="button"
                    variant="outline"
                    onClick={() => addProduct(product.id)}
                    className="h-auto p-3 text-left justify-start"
                  >
                    <div>
                      <div className="font-medium">{product.productName}</div>
                      <div className="text-sm text-muted-foreground">
                        {product.companyName} - {product.size}
                      </div>
                      <div className="text-sm font-medium">৳{product.price}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {saleItems.length > 0 && (
              <div className="space-y-4">
                <Separator />
                <div>
                  <h4 className="font-medium mb-3">Selected Items</h4>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {saleItems.map((item) => (
                        <TableRow key={item.productId}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{item.productName}</div>
                              <div className="text-sm text-muted-foreground">
                                {item.companyName} - {item.size}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>৳{item.price}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center">{item.quantity}</span>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">৳{item.total}</TableCell>
                          <TableCell>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeItem(item.productId)}
                              className="text-destructive hover:text-destructive"
                            >
                              Remove
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Step 3: Payment & Delivery */}
        {saleItems.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">
                  3
                </span>
                Payment & Delivery Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="discount">Discount (Fixed Amount)</Label>
                    <Input
                      id="discount"
                      type="number"
                      value={discount}
                      onChange={(e) => setDiscount(Number.parseFloat(e.target.value) || 0)}
                      placeholder="Enter discount amount"
                      min="0"
                      max={subtotal}
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="paymentType">Payment Type</Label>
                    <Select value={paymentType} onValueChange={(value: "cash" | "credit") => setPaymentType(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Cash Sale</SelectItem>
                        <SelectItem value="credit">Credit Sale</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {paymentType === "credit" && (
                    <div className="grid gap-2">
                      <Label htmlFor="paidAmount">Partial Payment</Label>
                      <Input
                        id="paidAmount"
                        type="number"
                        value={paidAmount}
                        onChange={(e) => setPaidAmount(Number.parseFloat(e.target.value) || 0)}
                        placeholder="Enter paid amount"
                        min="0"
                        max={total}
                      />
                    </div>
                  )}

                  <div className="grid gap-2">
                    <Label htmlFor="deliveryStatus">Delivery Status</Label>
                    <Select
                      value={deliveryStatus}
                      onValueChange={(value: "pending" | "delivered" | "received") => setDeliveryStatus(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                        <SelectItem value="received">Received</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calculator className="h-4 w-4" />
                        Order Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>৳{subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Discount:</span>
                        <span>-৳{discount}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-medium">
                        <span>Total:</span>
                        <span>৳{total}</span>
                      </div>
                      {paymentType === "credit" && (
                        <>
                          <div className="flex justify-between">
                            <span>Paid:</span>
                            <span>৳{paidAmount}</span>
                          </div>
                          <div className="flex justify-between text-destructive font-medium">
                            <span>Due:</span>
                            <span>৳{dueAmount}</span>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="flex justify-end">
                <Button type="submit" size="lg" disabled={!selectedShopId || saleItems.length === 0}>
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Create Sale
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </form>

      {/* Recent Sales */}
      {sales.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>Latest sales orders created</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Shop</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Delivery</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell className="font-medium">{sale.shopName}</TableCell>
                    <TableCell>{sale.items.length} items</TableCell>
                    <TableCell>৳{sale.total}</TableCell>
                    <TableCell>
                      <Badge variant={sale.paymentType === "cash" ? "default" : "secondary"}>
                        {sale.paymentType === "cash" ? "Cash" : `Credit (Due: ৳${sale.dueAmount})`}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          sale.deliveryStatus === "received"
                            ? "default"
                            : sale.deliveryStatus === "delivered"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {sale.deliveryStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>{new Date(sale.createdAt).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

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
              <li>GET /api/shops - Fetch shops for dropdown</li>
              <li>GET /api/products - Fetch products with stock and pricing</li>
              <li>POST /api/sales - Create new sale order</li>
              <li>GET /api/sales - Fetch sales history</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
