'use client'

import React, { useEffect, useState } from 'react'
import { Button } from "@/components/ui/button"
import { Table } from "@/components/ui/table"
import { Select } from "@/components/ui/select"
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card"
import * as XLSX from 'xlsx'

// Sample data
const sampleStudents = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", company: "Company A", role: "Intern" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", company: "Company B", role: "Full-Time" },
    { id: 3, name: "Charlie Brown", email: "charlie@example.com", company: "Company A", role: "Intern" },
    { id: 4, name: "David Wilson", email: "david@example.com", company: "Company C", role: "Part-Time" },
    // Add more sample data as needed
]

export function RegisteredStudents() {
    const [students] = useState(sampleStudents) // Sample data (replace with fetched data if necessary)
    const [filteredStudents, setFilteredStudents] = useState(students)
    const [selectedCompany, setSelectedCompany] = useState('')

    useEffect(() => {
        // On component mount, you could fetch real student data here
        // fetchStudents().then(data => {
        //   setFilteredStudents(data);
        //   setStudents(data); // Set the students for filtering
        // });
    }, [])

    const handleFilterChange = (e) => {
        const company = e.target.value
        setSelectedCompany(company)

        if (company) {
            const filtered = students.filter(student => student.company === company)
            setFilteredStudents(filtered)
        } else {
            setFilteredStudents(students)
        }
    }

    const exportToExcel = () => {
        const ws = XLSX.utils.json_to_sheet(filteredStudents)
        const wb = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(wb, ws, "Students")
        XLSX.writeFile(wb, "Registered_Students.xlsx")
    }

    const uniqueCompanies = [...new Set(students.map(student => student.company))] // Get unique companies

    return (
        <div className="container mx-auto p-4">
            <Card>
                <CardHeader>
                    <CardTitle>Registered Students</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center mb-4">
                        <Select value={selectedCompany} onChange={handleFilterChange}>
                            <option value="">Filter by Company</option>
                            {uniqueCompanies.map((company, index) => (
                                <option key={index} value={company}>{company}</option>
                            ))}
                        </Select>
                        <Button onClick={exportToExcel} className="ml-4">Export to Excel</Button>
                    </div>
                    <Table className="table-auto w-full border-collapse border border-gray-200">
                        <thead className="bg-gray-100">
                        <tr>
                            <th className="border border-gray-200 px-4 py-2">ID</th>
                            <th className="border border-gray-200 px-4 py-2">Name</th>
                            <th className="border border-gray-200 px-4 py-2">Email</th>
                            <th className="border border-gray-200 px-4 py-2">Company</th>
                            <th className="border border-gray-200 px-4 py-2">Role</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredStudents.map(student => (
                            <tr key={student.id} className="hover:bg-gray-50">
                                <td className="border border-gray-200 px-4 py-2">{student.id}</td>
                                <td className="border border-gray-200 px-4 py-2">{student.name}</td>
                                <td className="border border-gray-200 px-4 py-2">{student.email}</td>
                                <td className="border border-gray-200 px-4 py-2">{student.company}</td>
                                <td className="border border-gray-200 px-4 py-2">{student.role}</td>
                            </tr>
                        ))}
                        </tbody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
