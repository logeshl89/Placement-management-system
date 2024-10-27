'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from 'next/navigation'

export function CreateUpcomingDrive() {
    const [company, setCompany] = useState('')
    const [date, setDate] = useState('')
    const [location, setLocation] = useState('')
    const [roles, setRoles] = useState('')
    const [deadline, setDeadline] = useState('')
    const router = useRouter()

    const handleSubmit = (e) => {
        e.preventDefault()

        // Here you can handle the submission logic, such as API call to save the drive
        console.log({
            company,
            date,
            location,
            roles,
            deadline,
        })

        // After successful submission, redirect to the drives page or another page
        router.push('/upcoming-drives') // Adjust the route as necessary
    }

    return (
        <div className="container mx-auto p-4">
            <Card>
                <CardHeader>
                    <CardTitle>Create Upcoming Drive</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            placeholder="Company Name"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            required
                        />
                        <Input
                            type="date"
                            placeholder="Date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                        <Input
                            placeholder="Location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            required
                        />
                        <Textarea
                            placeholder="Roles (comma separated)"
                            value={roles}
                            onChange={(e) => setRoles(e.target.value)}
                            required
                        />
                        <Input
                            type="date"
                            placeholder="Application Deadline"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                            required
                        />
                        <div className="flex justify-end">
                            <Button type="submit">Add Drive</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
