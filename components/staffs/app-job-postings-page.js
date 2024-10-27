'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"

const jobPostingsData = [
  { id: 1, title: 'Software Engineer', company: 'Tech Corp', deadline: '2023-07-15', applicants: 45, status: 'Open' },
  { id: 2, title: 'Data Analyst', company: 'Data Insights', deadline: '2023-07-20', applicants: 30, status: 'Open' },
  { id: 3, title: 'Product Manager', company: 'Innovate Inc', deadline: '2023-07-10', applicants: 25, status: 'Closed' },
  { id: 4, title: 'UX Designer', company: 'Design Masters', deadline: '2023-07-25', applicants: 20, status: 'Open' },
]

export function JobPostingByStaffs() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Job Postings Management</h1>
        <Button>Add New Job Posting</Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Current Job Postings</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job Title</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Application Deadline</TableHead>
                <TableHead>Applicants</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobPostingsData.map((job) => (
                <TableRow key={job.id}>
                  <TableCell>{job.title}</TableCell>
                  <TableCell>{job.company}</TableCell>
                  <TableCell>{job.deadline}</TableCell>
                  <TableCell>{job.applicants}</TableCell>
                  <TableCell>{job.status}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" className="mr-2">Edit</Button>
                    <Button variant="outline" size="sm">View Applicants</Button>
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