"use client"

import React, {useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card"
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table"
import {Select} from "@/components/ui/select"
// import { Input } from "@/components/ui/input"
import {Badge} from "@/components/ui/badge"
import {Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip} from 'recharts'

// Mock data (replace with actual data in a real application)
const placementData = {
  placed: 150,
  notPlaced: 100,
  totalCompanies: 25,
  totalinterns:21
}

const studentData = [
  { id: 1, name: "John Doe", department: "Computer Science", status: "Placed", roundsCleared: 3, company: "Tech Corp", finalResult: "Selected" },
  { id: 2, name: "Jane Smith", department: "Electrical Engineering", status: "In Process", roundsCleared: 2, company: "Power Systems Inc", finalResult: "Pending" },
  { id: 3, name: "Alice Johnson", department: "Mechanical Engineering", status: "Not Placed", roundsCleared: 1, company: "Auto Mechanics Ltd", finalResult: "Not Selected" },
]

const upcomingDrives = [
  { id: 1, company: "Software Solutions Inc", date: "2024-03-15", eligibility: "CGPA >= 3.5", location: "Virtual", departments: "AI,ECE", studentsRegistered: 50 },
  { id: 2, company: "Data Analytics Co", date: "2024-03-20", eligibility: "CGPA >= 3.0", location: "On-Campus", departments: "ECE,MECH", studentsRegistered: 75 },
]

export default function PlacementOverview() {
  const [departmentFilter, setDepartmentFilter] = useState("All")
  const [companyFilter, setCompanyFilter] = useState("All")

  const filteredStudents = studentData.filter(student =>
      (departmentFilter === "All" || student.department === departmentFilter) &&
      (companyFilter === "All" || student.company === companyFilter)
  )

  const pieChartData = [
    { name: 'Placed', value: placementData.placed },
    { name: 'Not Placed', value: placementData.notPlaced },
  ]

  const COLORS = ['#0088FE', '#FF8042']

  return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Placement Overview</h1>

        {/* Pie Chart and Summary Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Placement Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                        data={pieChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {pieChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center mt-4">Total Companies Visited: {placementData.totalCompanies}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Summary Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Students Placed</p>
                  <p className="text-2xl font-bold">{placementData.placed}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Students in Process</p>
                  <p className="text-2xl font-bold">{studentData.filter(s => s.status === "In Process").length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Drives Conducted</p>
                  <p className="text-2xl font-bold">{placementData.totalCompanies}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Drives Scheduled</p>
                  <p className="text-2xl font-bold">{upcomingDrives.length}</p>
                </div>
              </div>
            </CardContent>

              <CardHeader>
                <CardTitle>Total Students</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students Internship</p>
                    <p className="text-2xl font-bold">{placementData.totalinterns}</p>
                  </div>

                </div>
              </CardContent>


          </Card>

        </div>

        {/* Detailed Student Progress Table */}
        <Card>
          <CardHeader>
            <CardTitle>Student Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between mb-4">
              <Select
                  value={departmentFilter}
                  onValueChange={setDepartmentFilter}
              >
                <option value="All">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Electrical Engineering">Electrical Engineering</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
              </Select>
              <Select
                  value={companyFilter}
                  onValueChange={setCompanyFilter}
              >
                <option value="All">All Companies</option>
                <option value="Tech Corp">Tech Corp</option>
                <option value="Power Systems Inc">Power Systems Inc</option>
                <option value="Auto Mechanics Ltd">Auto Mechanics Ltd</option>
              </Select>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Placement Status</TableHead>
                  <TableHead>Rounds Cleared</TableHead>
                  <TableHead>Company Name</TableHead>
                  <TableHead>Final Result</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell>{student.name}</TableCell>
                      <TableCell>{student.department}</TableCell>
                      <TableCell>
                        <Badge variant={
                          student.status === "Placed" ? "success" :
                              student.status === "In Process" ? "warning" : "destructive"
                        }>
                          {student.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{student.roundsCleared}</TableCell>
                      <TableCell>{student.company}</TableCell>
                      <TableCell>{student.finalResult}</TableCell>
                    </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Upcoming Drives Section */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Drives</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company Name</TableHead>
                  <TableHead>Drive Date</TableHead>
                  <TableHead>Eligibility</TableHead>
                  <TableHead>Location/Mode</TableHead>
                  <TableHead>Students Registered</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcomingDrives.map((drive) => (
                    <TableRow key={drive.id}>
                      <TableCell>{drive.company}</TableCell>
                      <TableCell>{drive.date}</TableCell>
                      <TableCell>{drive.eligibility}</TableCell>
                      <TableCell>{drive.location}</TableCell>
                      <TableCell>{drive.studentsRegistered}</TableCell>
                      <TableCell>{drive.departments}</TableCell>
                    </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
  )
}