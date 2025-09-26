"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { CreditCard, History, DollarSign } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface PaymentHistory {
  id: string
  date: string
  amount: number
  type: "partial" | "full"
  collectedBy: string
}

interface ShopDue {
  id: string
  shopName: string
  owner: string
  totalDue: number
  lastPayment: string
  paymentHistory: PaymentHistory[]
}

export default function DuePaymentsPage() {
  const [shopsDue, setShopsDue] = useState<ShopDue[]>([
    {
      id: "1",
      shopName: "Corner Store",
      owner: "John Smith",
      totalDue: 15000,
      lastPayment: "2024-01-15",
      paymentHistory: [
        {
          id: "p1",
          date: "2024-01-15",
          amount: 5000,
          type: "partial",
          collectedBy: "Staff User",
        },
        {
          id: "p2",
          date: "2024-01-10",
          amount: 10000,
          type: "partial",
          collectedBy: "Admin User",
        },
      ],
    },
    {
      id: "2",
      shopName: "Downtown Market",
      owner: "Sarah Johnson",
      totalDue: 25000,
      lastPayment: "2024-01-12",
      paymentHistory: [
        {
          id: "p3",
          date: "2024-01-12",
          amount: 15000,
          type: "partial",
          collectedBy: "Staff User",
        },
      ],
    },
  ])

  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false)
  const [selectedShop, setSelectedShop] = useState<ShopDue | null>(null)
  const [paymentData, setPaymentData] = useState({
    amount: "",
    type: "partial" as "partial" | "full",
    collectedBy: "Staff User",
  })

  const userRole = typeof window !== "undefined" ? localStorage.getItem("userRole") : null
  const isStaff = userRole === "staff"

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedShop) return

    const paymentAmount = Number(paymentData.amount)
    const newPayment: PaymentHistory = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      amount: paymentAmount,
      type: paymentData.type,
      collectedBy: paymentData.collectedBy,
    }

    setShopsDue(
      shopsDue.map((shop) =>
        shop.id === selectedShop.id
          ? {
              ...shop,
              totalDue: Math.max(0, shop.totalDue - paymentAmount),
              lastPayment: newPayment.date,
              paymentHistory: [newPayment, ...shop.paymentHistory],
            }
          : shop,
      ),
    )

    setIsPaymentDialogOpen(false)
    setPaymentData({ amount: "", type: "partial", collectedBy: "Staff User" })
    setSelectedShop(null)
  }

  const openPaymentDialog = (shop: ShopDue) => {
    setSelectedShop(shop)
    setPaymentData({ amount: "", type: "partial", collectedBy: "Staff User" })
    setIsPaymentDialogOpen(true)
  }

  const openHistoryDialog = (shop: ShopDue) => {
    setSelectedShop(shop)
    setIsHistoryDialogOpen(true)
  }

  const totalDueAmount = shopsDue.reduce((sum, shop) => sum + shop.totalDue, 0)

  if (isStaff) {
    return (
      <div className="space-y-4 p-4">
        {/* Simple header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Due Payments</h1>
          <p className="text-muted-foreground">Collect payments from shops</p>
        </div>

        {/* Total due card */}
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-6 text-center">
            <DollarSign className="h-12 w-12 mx-auto mb-2 text-red-500" />
            <p className="text-sm text-muted-foreground mb-1">Total Due Amount</p>
            <p className="text-3xl font-bold text-red-600">৳{totalDueAmount.toLocaleString()}</p>
          </CardContent>
        </Card>

        {/* Simple shop cards */}
        <div className="space-y-4">
          {shopsDue.map((shop) => (
            <Card key={shop.id} className="border-2">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{shop.shopName}</h3>
                    <p className="text-muted-foreground">{shop.owner}</p>
                    <p className="text-sm text-muted-foreground">Last payment: {shop.lastPayment}</p>
                  </div>
                  <Badge variant={shop.totalDue > 0 ? "destructive" : "secondary"} className="text-lg px-3 py-1">
                    ৳{shop.totalDue.toLocaleString()}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => openPaymentDialog(shop)}
                    disabled={shop.totalDue === 0}
                    className="h-12 text-lg bg-green-600 hover:bg-green-700"
                  >
                    <CreditCard className="h-5 w-5 mr-2" />
                    Collect
                  </Button>
                  <Button variant="outline" onClick={() => openHistoryDialog(shop)} className="h-12 text-lg">
                    <History className="h-5 w-5 mr-2" />
                    History
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Simple Payment Collection Dialog */}
        <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
          <DialogContent className="sm:max-w-[90vw] mx-4">
            <DialogHeader>
              <DialogTitle className="text-xl">Collect Payment</DialogTitle>
              <DialogDescription className="text-lg">
                From: {selectedShop?.shopName}
                <br />
                Due: ৳{selectedShop?.totalDue.toLocaleString()}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handlePaymentSubmit}>
              <div className="space-y-6 py-4">
                <div>
                  <Label htmlFor="amount" className="text-lg">
                    Payment Amount (৳)
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    value={paymentData.amount}
                    onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                    max={selectedShop?.totalDue}
                    className="h-12 text-lg mt-2"
                    placeholder="Enter amount"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="collectedBy" className="text-lg">
                    Collected By
                  </Label>
                  <Input
                    id="collectedBy"
                    value={paymentData.collectedBy}
                    onChange={(e) => setPaymentData({ ...paymentData, collectedBy: e.target.value })}
                    className="h-12 text-lg mt-2"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full h-12 text-lg">
                  Collect Payment
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Simple Payment History Dialog */}
        <Dialog open={isHistoryDialogOpen} onOpenChange={setIsHistoryDialogOpen}>
          <DialogContent className="sm:max-w-[90vw] mx-4">
            <DialogHeader>
              <DialogTitle className="text-xl">Payment History</DialogTitle>
              <DialogDescription className="text-lg">{selectedShop?.shopName}</DialogDescription>
            </DialogHeader>
            <div className="max-h-96 overflow-y-auto space-y-3">
              {selectedShop?.paymentHistory.map((payment) => (
                <Card key={payment.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold text-lg">৳{payment.amount.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">{payment.date}</p>
                        <p className="text-sm text-muted-foreground">By: {payment.collectedBy}</p>
                      </div>
                      <Badge variant={payment.type === "full" ? "default" : "secondary"}>
                        {payment.type === "full" ? "Full" : "Partial"}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Due Payments</h1>
          <p className="text-muted-foreground">Track and collect outstanding payments from shops</p>
        </div>
        <Card className="w-64">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Due</p>
                <p className="text-2xl font-bold text-red-600">৳{totalDueAmount.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Shops with Outstanding Payments</CardTitle>
          <CardDescription>Manage payment collections and track payment history</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shop Name</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead className="text-right">Total Due</TableHead>
                <TableHead>Last Payment</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shopsDue.map((shop) => (
                <TableRow key={shop.id}>
                  <TableCell className="font-medium">{shop.shopName}</TableCell>
                  <TableCell>{shop.owner}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={shop.totalDue > 0 ? "destructive" : "secondary"}>
                      ৳{shop.totalDue.toLocaleString()}
                    </Badge>
                  </TableCell>
                  <TableCell>{shop.lastPayment}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openPaymentDialog(shop)}
                        disabled={shop.totalDue === 0}
                      >
                        <CreditCard className="h-4 w-4 mr-1" />
                        Collect
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => openHistoryDialog(shop)}>
                        <History className="h-4 w-4 mr-1" />
                        History
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Payment Collection Dialog */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Collect Payment</DialogTitle>
            <DialogDescription>
              Collect payment from {selectedShop?.shopName} (Due: ৳{selectedShop?.totalDue.toLocaleString()})
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handlePaymentSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="amount">Payment Amount (৳)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={paymentData.amount}
                  onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                  max={selectedShop?.totalDue}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Payment Type</Label>
                <Select
                  value={paymentData.type}
                  onValueChange={(value: "partial" | "full") => setPaymentData({ ...paymentData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="partial">Partial Payment</SelectItem>
                    <SelectItem value="full">Full Payment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="collectedBy">Collected By</Label>
                <Input
                  id="collectedBy"
                  value={paymentData.collectedBy}
                  onChange={(e) => setPaymentData({ ...paymentData, collectedBy: e.target.value })}
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Collect Payment</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Payment History Dialog */}
      <Dialog open={isHistoryDialogOpen} onOpenChange={setIsHistoryDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Payment History</DialogTitle>
            <DialogDescription>Payment history for {selectedShop?.shopName}</DialogDescription>
          </DialogHeader>
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Collected By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedShop?.paymentHistory.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>৳{payment.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={payment.type === "full" ? "default" : "secondary"}>
                        {payment.type === "full" ? "Full" : "Partial"}
                      </Badge>
                    </TableCell>
                    <TableCell>{payment.collectedBy}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
