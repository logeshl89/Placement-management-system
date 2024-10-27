'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Placeholder data
const studentData = {
    name: "Jane Doe",
    id: "STU2023001",
    email: "jane.doe@example.com",
    phone: "+1 (555) 123-4567",
    department: "Computer Science",
    year: "4th Year",
    cgpa: 3.8,
    image: "/placeholder.svg",
    about: "Dedicated and ambitious computer science student with a passion for artificial intelligence and machine learning. Seeking opportunities to apply theoretical knowledge in practical scenarios.",
    skills: [
        { name: "Java", level: 90 },
        { name: "Python", level: 85 },
        { name: "React", level: 75 },
        { name: "Machine Learning", level: 70 },
        { name: "Data Structures", level: 80 },
    ],
    education: [
        { degree: "B.Tech in Computer Science", institution: "Tech University", year: "2020-2024" },
        { degree: "High School Diploma", institution: "City High School", year: "2018-2020" },
    ],
    projects: [
        { name: "AI-powered Chess Engine", description: "Developed a chess engine using minimax algorithm with alpha-beta pruning." },
        { name: "E-commerce Web Application", description: "Built a full-stack e-commerce platform using MERN stack." },
    ],
    certifications: [
        { name: "Machine Learning Specialization", issuer: "Coursera", year: "2022" },
        { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2023" },
    ],
    placements: [
        { company: "Tech Innovators Inc.", role: "Software Engineer Intern", status: "Completed", year: "2023" },
        { company: "Data Dynamics Ltd.", role: "Data Analyst", status: "Offered", year: "2024" },
    ],
}

export function StudentProfile() {
    return (
        <div className="container mx-auto p-4 space-y-6">
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                        <Avatar className="w-32 h-32">
                            <AvatarImage src={studentData.image} alt={studentData.name} />
                            <AvatarFallback>{studentData.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                            <h1 className="text-3xl font-bold">{studentData.name}</h1>
                            <p className="text-lg text-muted-foreground">{studentData.department} - {studentData.year}</p>
                            <p>Student ID: {studentData.id}</p>
                            <p>Email: {studentData.email}</p>
                            <p>Phone: {studentData.phone}</p>
                            <p>CGPA: {studentData.cgpa}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="about">
                <TabsList>
                    <TabsTrigger value="about">About</TabsTrigger>
                    <TabsTrigger value="academic">Academic</TabsTrigger>
                    <TabsTrigger value="skills">Skills</TabsTrigger>
                    <TabsTrigger value="placements">Placements</TabsTrigger>
                    <TabsTrigger value="projects">Projects</TabsTrigger>
                    <TabsTrigger value="achievements">Achievements</TabsTrigger>
                    <TabsTrigger value="certification">Certifications</TabsTrigger>
                </TabsList>
                <TabsContent value="about">
                    <Card>
                        <CardHeader>
                            <CardTitle>About {studentData.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>{studentData.about}</p>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="academic">
                    <Card>
                        <CardHeader>
                            <CardTitle>Education</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Degree</TableHead>
                                        <TableHead>Institution</TableHead>
                                        <TableHead>Year</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {studentData.education.map((edu, index) => (
                                        <TableRow key={index}>
                                            <TableCell>{edu.degree}</TableCell>
                                            <TableCell>{edu.institution}</TableCell>
                                            <TableCell>{edu.year}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="certification">
                    <Card className="mt-6">
                        <CardHeader>
                            <CardTitle>Certifications</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="list-disc pl-5 space-y-2">
                                {studentData.certifications.map((cert, index) => (
                                    <li key={index}>
                                        {cert.name} - {cert.issuer} ({cert.year})
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                </TabsContent>
                <TabsContent value="skills">
                    <Card>
                        <CardHeader>
                            <CardTitle>Technical Skills</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {studentData.skills.map((skill, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between mb-1">
                                            <span>{skill.name}</span>
                                            <span>{skill.level}%</span>
                                        </div>
                                        <Progress value={skill.level} className="w-full" />
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="projects">
                    <Card className="mt-6">
                        <CardHeader>
                            <CardTitle>Projects</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="list-disc pl-5 space-y-2">
                                {studentData.projects.map((project, index) => (
                                    <li key={index}>
                                        <strong>{project.name}</strong>: {project.description}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="placements">
                    <Card>
                        <CardHeader>
                            <CardTitle>Placement History</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Company</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Year</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {studentData.placements.map((placement, index) => (
                                        <TableRow key={index}>
                                            <TableCell>{placement.company}</TableCell>
                                            <TableCell>{placement.role}</TableCell>
                                            <TableCell>{placement.year}</TableCell>
                                            <TableCell>
                                                <Badge variant={placement.status === 'Completed' ? 'secondary' : 'default'}>
                                                    {placement.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}

