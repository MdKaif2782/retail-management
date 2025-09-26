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

interface Company {
  id: string
  companyName: string
  createdAt: string
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([
    {
      id: "1",
      companyName: "ABC Suppliers Ltd",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      companyName: "Global Trade Co",
      createdAt: "2024-01-20",
    },
    {
      id: "3",
      companyName: "Premium Products Inc",
      createdAt: "2024-02-01",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCompany, setEditingCompany] = useState<Company | null>(null)
  const [formData, setFormData] = useState({
    companyName: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingCompany) {
      // Update existing company
      setCompanies(
        companies.map((company) => (company.id === editingCompany.id ? { ...company, ...formData } : company)),
      )
    } else {
      // Add new company
      const newCompany: Company = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString().split("T")[0],
      }
      setCompanies([...companies, newCompany])
    }

    setIsDialogOpen(false)
    setEditingCompany(null)
    setFormData({ companyName: "" })
  }

  const handleEdit = (company: Company) => {
    setEditingCompany(company)
    setFormData({
      companyName: company.companyName,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setCompanies(companies.filter((company) => company.id !== id))
  }

  const openAddDialog = () => {
    setEditingCompany(null)
    setFormData({ companyName: "" })
    setIsDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Companies Management</h1>
          <p className="text-muted-foreground">Manage supplier companies for product sourcing</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAddDialog}>
              <Plus className="mr-2 h-4 w-4" />
              Add Company
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingCompany ? "Edit Company" : "Add New Company"}</DialogTitle>
              <DialogDescription>
                {editingCompany ? "Update company information" : "Enter the details for the new company"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Enter company name"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">{editingCompany ? "Update Company" : "Add Company"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Companies</CardTitle>
          <CardDescription>View and manage all supplier companies</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company Name</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {companies.map((company) => (
                <TableRow key={company.id}>
                  <TableCell className="font-medium">{company.companyName}</TableCell>
                  <TableCell>{new Date(company.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(company)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(company.id)}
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
              <li>GET /api/companies - Fetch all companies</li>
              <li>POST /api/companies - Create new company</li>
              <li>PUT /api/companies/:id - Update company</li>
              <li>DELETE /api/companies/:id - Delete company</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
