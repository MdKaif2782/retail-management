"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, CheckCircle, Package, Truck, Clock } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DeliveryItem {
  productName: string
  companyName: string
  size: string
  quantity: number
}

interface Delivery {
  id: string
  shopName: string
  shopOwner: string
  items: DeliveryItem[]
  total: number
  paymentType: "cash" | "credit"
  paidAmount: number
  dueAmount: number
  deliveryStatus: "pending" | "delivered" | "received"
  paymentStatus: "paid" | "partial" | "unpaid"
  createdAt: string
  deliveredAt?: string
  receivedAt?: string
}

export default function DeliveriesPage() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([
    {
      id: "1",
      shopName: "City Mart",
      shopOwner: "John Doe",
      items: [
        { productName: "Premium Rice", companyName: "ABC Suppliers Ltd", size: "25kg", quantity: 5 },
        { productName: "Wheat Flour", companyName: "Global Trade Co", size: "10kg", quantity: 10 },
      ],
      total: 10500,
      paymentType: "credit",
      paidAmount: 5000,
      dueAmount: 5500,
      deliveryStatus: "delivered",
      paymentStatus: "partial",
      createdAt: "2024-01-15T10:30:00Z",
      deliveredAt: "2024-01-16T14:20:00Z",
    },
    {
      id: "2",
      shopName: "Village Store",
      shopOwner: "Jane Smith",
      items: [{ productName: "Cooking Oil", companyName: "Premium Products Inc", size: "5L", quantity: 8 }],
      total: 6400,
      paymentType: "cash",
      paidAmount: 6400,
      dueAmount: 0,
      deliveryStatus: "pending",
      paymentStatus: "paid",
      createdAt: "2024-01-17T09:15:00Z",
    },
    {
      id: "3",
      shopName: "Corner Shop",
      shopOwner: "Mike Johnson",
      items: [
        { productName: "Premium Rice", companyName: "ABC Suppliers Ltd", size: "25kg", quantity: 3 },
        { productName: "Cooking Oil", companyName: "Premium Products Inc", size: "5L", quantity: 4 },
      ],
      total: 6800,
      paymentType: "credit",
      paidAmount: 0,
      dueAmount: 6800,
      deliveryStatus: "received",
      paymentStatus: "unpaid",
      createdAt: "2024-01-14T16:45:00Z",
      deliveredAt: "2024-01-15T11:30:00Z",
      receivedAt: "2024-01-15T15:20:00Z",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [paymentFilter, setPaymentFilter] = useState<string>("all")

  const filteredDeliveries = deliveries.filter((delivery) => {
    const matchesSearch =
      delivery.shopName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      delivery.shopOwner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      delivery.items.some((item) => item.productName.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesStatus = statusFilter === "all" || delivery.deliveryStatus === statusFilter
    const matchesPayment = paymentFilter === "all" || delivery.paymentStatus === paymentFilter

    return matchesSearch && matchesStatus && matchesPayment
  })

  const handleConfirmReceived = (deliveryId: string) => {
    setDeliveries(
      deliveries.map((delivery) =>
        delivery.id === deliveryId
          ? {
              ...delivery,
              deliveryStatus: "received" as const,
              receivedAt: new Date().toISOString(),
            }
          : delivery,
      ),
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />
      case "delivered":
        return <Truck className="h-4 w-4" />
      case "received":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Package className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "outline"
      case "delivered":
        return "secondary"
      case "received":
        return "default"
      default:
        return "outline"
    }
  }

  const getPaymentColor = (status: string) => {
    switch (status) {
      case "paid":
        return "default"
      case "partial":
        return "secondary"
      case "unpaid":
        return "destructive"
      default:
        return "outline"
    }
  }

  const userRole = typeof window !== "undefined" ? localStorage.getItem("userRole") : null
  const isStaff = userRole === "staff"

  if (isStaff) {
    return (
      <div className="space-y-4 p-4">
        {/* Simple header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Deliveries</h1>
          <p className="text-muted-foreground">Track delivery status</p>
        </div>

        {/* Simple search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search shop or product..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 h-12 text-lg"
          />
        </div>

        {/* Simple stats cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="text-center">
            <CardContent className="p-4">
              <Clock className="h-8 w-8 mx-auto mb-2 text-orange-500" />
              <p className="text-2xl font-bold">{deliveries.filter((d) => d.deliveryStatus === "pending").length}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <Truck className="h-8 w-8 mx-auto mb-2 text-blue-500" />
              <p className="text-2xl font-bold">{deliveries.filter((d) => d.deliveryStatus === "delivered").length}</p>
              <p className="text-sm text-muted-foreground">Delivered</p>
            </CardContent>
          </Card>
        </div>

        {/* Simple delivery cards */}
        <div className="space-y-4">
          {filteredDeliveries.map((delivery) => (
            <Card key={delivery.id} className="border-2">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{delivery.shopName}</h3>
                    <p className="text-muted-foreground">{delivery.shopOwner}</p>
                  </div>
                  <Badge variant={getStatusColor(delivery.deliveryStatus)} className="text-sm">
                    {delivery.deliveryStatus}
                  </Badge>
                </div>

                <div className="space-y-2 mb-4">
                  {delivery.items.map((item, index) => (
                    <div key={index} className="text-sm bg-muted p-2 rounded">
                      <span className="font-medium">{item.productName}</span>
                      <span className="text-muted-foreground"> × {item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-lg font-bold">৳{delivery.total.toLocaleString()}</p>
                    {delivery.dueAmount > 0 && (
                      <p className="text-sm text-red-600">Due: ৳{delivery.dueAmount.toLocaleString()}</p>
                    )}
                  </div>
                  <Badge variant={getPaymentColor(delivery.paymentStatus)}>{delivery.paymentStatus}</Badge>
                </div>

                {delivery.deliveryStatus === "delivered" && (
                  <Button
                    onClick={() => handleConfirmReceived(delivery.id)}
                    className="w-full h-12 text-lg bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Confirm Received
                  </Button>
                )}

                {delivery.deliveryStatus === "pending" && (
                  <div className="w-full h-12 flex items-center justify-center bg-orange-100 rounded text-orange-700 font-medium">
                    <Clock className="h-5 w-5 mr-2" />
                    Awaiting Delivery
                  </div>
                )}

                {delivery.deliveryStatus === "received" && (
                  <div className="w-full h-12 flex items-center justify-center bg-green-100 rounded text-green-700 font-medium">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Completed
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
      <div>
        <h1 className="text-3xl font-bold text-foreground">Deliveries Management</h1>
        <p className="text-muted-foreground">Track and manage delivery status for all orders</p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
          <CardDescription>Find deliveries by shop, owner, or product</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search deliveries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Delivery Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="received">Received</SelectItem>
              </SelectContent>
            </Select>
            <Select value={paymentFilter} onValueChange={setPaymentFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Payment Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payments</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partial">Partial</SelectItem>
                <SelectItem value="unpaid">Unpaid</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{deliveries.filter((d) => d.deliveryStatus === "pending").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Delivered</p>
                <p className="text-2xl font-bold">
                  {deliveries.filter((d) => d.deliveryStatus === "delivered").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Received</p>
                <p className="text-2xl font-bold">{deliveries.filter((d) => d.deliveryStatus === "received").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Total Due</p>
                <p className="text-2xl font-bold">
                  ৳{deliveries.reduce((sum, d) => sum + d.dueAmount, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deliveries Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Deliveries ({filteredDeliveries.length})</CardTitle>
          <CardDescription>Manage delivery status and track payments</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shop Details</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead>Delivery Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDeliveries.map((delivery) => (
                <TableRow key={delivery.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{delivery.shopName}</div>
                      <div className="text-sm text-muted-foreground">{delivery.shopOwner}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {delivery.items.map((item, index) => (
                        <div key={index} className="text-sm">
                          <span className="font-medium">{item.productName}</span>
                          <span className="text-muted-foreground"> × {item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">৳{delivery.total.toLocaleString()}</div>
                      {delivery.paymentType === "credit" && delivery.dueAmount > 0 && (
                        <div className="text-sm text-muted-foreground">
                          Paid: ৳{delivery.paidAmount.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getPaymentColor(delivery.paymentStatus)}>
                      {delivery.paymentStatus === "partial"
                        ? /* Updated currency symbol from ₹ to ৳ */ `Partial (৳${delivery.dueAmount} due)`
                        : delivery.paymentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(delivery.deliveryStatus)} className="flex items-center gap-1 w-fit">
                      {getStatusIcon(delivery.deliveryStatus)}
                      {delivery.deliveryStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{new Date(delivery.createdAt).toLocaleDateString()}</div>
                      <div className="text-muted-foreground">
                        {new Date(delivery.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {delivery.deliveryStatus === "delivered" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleConfirmReceived(delivery.id)}
                        className="text-green-600 hover:text-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Confirm Received
                      </Button>
                    )}
                    {delivery.deliveryStatus === "received" && (
                      <Badge variant="outline" className="text-green-600">
                        Completed
                      </Badge>
                    )}
                    {delivery.deliveryStatus === "pending" && (
                      <Badge variant="outline" className="text-orange-600">
                        Awaiting Delivery
                      </Badge>
                    )}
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
              <li>GET /api/deliveries - Fetch all deliveries with filters</li>
              <li>PUT /api/deliveries/:id/status - Update delivery status</li>
              <li>PUT /api/deliveries/:id/payment - Update payment status</li>
              <li>GET /api/deliveries/stats - Get delivery statistics</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
