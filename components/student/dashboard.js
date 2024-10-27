'use client'
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card"

export default function Dashboard() {
    // This data would typically come from an API call
    const interviewStats = {
        totalInterviews: 5,
        selected: 2,
        pending: 1,
        rejected: 2
    }

    const upcomingInterviews = [
        { company: "Tech Innovators Inc.", date: "2023-07-15", role: "Software Engineer" },
        { company: "Data Dynamics Ltd.", date: "2023-07-20", role: "Data Analyst" }
    ]

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Welcome to Your Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Total Interviews</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">{interviewStats.totalInterviews}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Selected</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-green-600">{interviewStats.selected}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Pending</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-yellow-600">{interviewStats.pending}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Rejected</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-red-600">{interviewStats.rejected}</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Upcoming Interviews</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                        {upcomingInterviews.map((interview, index) => (
                            <li key={index} className="bg-gray-100 p-3 rounded-lg">
                                <p className="font-semibold">{interview.company}</p>
                                <p>Role: {interview.role}</p>
                                <p>Date: {interview.date}</p>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

        </div>
    )
}