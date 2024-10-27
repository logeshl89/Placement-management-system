'use client'

import React, { useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Placeholder data for applicants
const applicantsData = [
  { id: 1, name: "John Doe", email: "john@example.com", position: "Software Engineer", status: "Pending" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", position: "Data Analyst", status: "Interviewed" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", position: "UX Designer", status: "Rejected" },
  { id: 4, name: "Alice Brown", email: "alice@example.com", position: "Product Manager", status: "Accepted" },
]

export default function ApplicantsTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedApplicant, setSelectedApplicant] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredApplicants = applicantsData.filter(applicant =>
      applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      applicant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      applicant.position.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleViewApplicant = (applicant) => {
    setSelectedApplicant(applicant)
    setIsModalOpen(true)
  }

  return (
      <div className="container mx-auto p-4 space-y-6">
        <h1 className="text-2xl font-bold mb-4">Applicants</h1>
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
          <Input
              placeholder="Search applicants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
          />
          <Button>Add New Applicant</Button>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead className="hidden sm:table-cell">Position</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApplicants.map((applicant) => (
                  <TableRow key={applicant.id}>
                    <TableCell>{applicant.name}</TableCell>
                    <TableCell className="hidden md:table-cell">{applicant.email}</TableCell>
                    <TableCell className="hidden sm:table-cell">{applicant.position}</TableCell>
                    <TableCell>
                      <Badge variant={
                        applicant.status === "Accepted" ? "success" :
                            applicant.status === "Rejected" ? "destructive" :
                                applicant.status === "Interviewed" ? "warning" : "default"
                      }>
                        {applicant.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button onClick={() => handleViewApplicant(applicant)}>View</Button>
                    </TableCell>
                  </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Applicant Details</DialogTitle>
              <DialogDescription>Detailed information about the applicant</DialogDescription>
            </DialogHeader>
            {selectedApplicant && (
                <Card>
                  <CardHeader>
                    <CardTitle>{selectedApplicant.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p><strong>Email:</strong> {selectedApplicant.email}</p>
                    <p><strong>Position:</strong> {selectedApplicant.position}</p>
                    <p><strong>Status:</strong>
                      <Badge className="ml-2" variant={
                        selectedApplicant.status === "Accepted" ? "success" :
                            selectedApplicant.status === "Rejected" ? "destructive" :
                                selectedApplicant.status === "Interviewed" ? "warning" : "default"
                      }>
                        {selectedApplicant.status}
                      </Badge>
                    </p>
                  </CardContent>
                </Card>
            )}
          </DialogContent>
        </Dialog>
      </div>
  )
}