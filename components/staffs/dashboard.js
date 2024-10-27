'use client'
import React from 'react'
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card"
import {MapPin} from "lucide-react";



export default function StaffsDashboard() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Total Students</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">1,234</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Placed Students</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-green-600">987</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Companies Visited</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">45</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Avg. Package</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">₹6.5 LPA</p>
                    </CardContent>
                </Card>
            </div>

            <h2 className="text-2xl font-bold">Training & Placement</h2>
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Batch Statistics</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-center">Pie charts would go here</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Openings & Drives | Academic Year - 2020-2021</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            {['NN Group', 'Smart Classes', 'XVCS Technologies', 'IDIDS Services & Technologies', 'JKL Services'].map((company, index) => (
                                <li key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                    <span>{company}</span>
                                    <div className="flex items-center">
                                        <MapPin className="h-4 w-4 mr-1"/>
                                        <span className="text-sm text-gray-600">Location</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}