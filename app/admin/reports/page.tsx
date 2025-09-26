"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"

const profitByCompanyData = [
  { company: "Praan", sales: 150000, expenses: 45000, profit: 105000 },
  { company: "Akij", sales: 120000, expenses: 38000, profit: 82000 },
  { company: "Square", sales: 95000, expenses: 28000, profit: 67000 },
  { company: "Beximco", sales: 80000, expenses: 25000, profit: 55000 },
]

const monthlyData = [
  { month: "Jan", sales: 445000, expenses: 136000, profit: 309000 },
  { month: "Feb", sales: 420000, expenses: 128000, profit: 292000 },
  { month: "Mar", sales: 480000, expenses: 145000, profit: 335000 },
  { month: "Apr", sales: 510000, expenses: 155000, profit: 355000 },
  { month: "May", sales: 495000, expenses: 148000, profit: 347000 },
  { month: "Jun", sales: 525000, expenses: 162000, profit: 363000 },
]

const expenseBreakdown = [
  { name: "Electricity", value: 45000, color: "#8884d8" },
  { name: "Transport", value: 35000, color: "#82ca9d" },
  { name: "Office Supplies", value: 25000, color: "#ffc658" },
  { name: "Marketing", value: 20000, color: "#ff7300" },
  { name: "Maintenance", value: 15000, color: "#00ff00" },
  { name: "Other", value: 10000, color: "#ff0000" },
]

export default function ReportsPage() {
  const [timeFilter, setTimeFilter] = useState("monthly")

  const totalSales = profitByCompanyData.reduce((sum, company) => sum + company.sales, 0)
  const totalExpenses = profitByCompanyData.reduce((sum, company) => sum + company.expenses, 0)
  const totalProfit = totalSales - totalExpenses

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Profit & Loss Reports</h1>
          <p className="text-muted-foreground">Comprehensive business performance analytics</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={timeFilter} onValueChange={setTimeFilter}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">৳{totalSales.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12% from last period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">৳{totalExpenses.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+8% from last period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">৳{totalProfit.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+15% from last period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profit Margin</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{((totalProfit / totalSales) * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">+2.3% from last period</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Profit by Company */}
        <Card>
          <CardHeader>
            <CardTitle>Profit by Company</CardTitle>
            <CardDescription>Compare performance across different companies</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={profitByCompanyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="company" />
                <YAxis />
                <Tooltip formatter={(value) => `৳${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="sales" fill="#8884d8" name="Sales" />
                <Bar dataKey="expenses" fill="#82ca9d" name="Expenses" />
                <Bar dataKey="profit" fill="#ffc658" name="Profit" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Expense Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
            <CardDescription>Distribution of expenses by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `৳${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Profit Trend</CardTitle>
          <CardDescription>Track profit performance over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `৳${value.toLocaleString()}`} />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} name="Sales" />
              <Line type="monotone" dataKey="expenses" stroke="#82ca9d" strokeWidth={2} name="Expenses" />
              <Line type="monotone" dataKey="profit" stroke="#ffc658" strokeWidth={2} name="Profit" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Company Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Company Performance Summary</CardTitle>
          <CardDescription>Detailed breakdown by company</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {profitByCompanyData.map((company) => (
              <div key={company.company} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <Badge variant="outline" className="text-sm">
                    {company.company}
                  </Badge>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Sales: ৳{company.sales.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Expenses: ৳{company.expenses.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">৳{company.profit.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">
                    {((company.profit / company.sales) * 100).toFixed(1)}% margin
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
