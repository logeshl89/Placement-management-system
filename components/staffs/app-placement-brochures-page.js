'use client'

import React, { useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Placeholder data (multiple students)
const studentsData = [
  {
    id: "STU2023001",
    name: "Jane Doe",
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
  },
  {
    id: "STU2023002",
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+1 (555) 987-6543",
    department: "Electrical Engineering",
    year: "4th Year",
    cgpa: 3.5,
    image: "/placeholder.svg",
    about: "Passionate electrical engineering student interested in renewable energy solutions. Eager to work on innovative projects.",
    skills: [
      { name: "Circuit Design", level: 80 },
      { name: "MATLAB", level: 75 },
      { name: "Python", level: 70 },
      { name: "Signal Processing", level: 65 },
    ],
    education: [
      { degree: "B.Tech in Electrical Engineering", institution: "Engineering College", year: "2020-2024" },
      { degree: "High School Diploma", institution: "Town High School", year: "2018-2020" },
    ],
    projects: [
      { name: "Solar Panel Optimization", description: "Developed a system to optimize solar panel angle for maximum sunlight capture." },
      { name: "Smart Home Automation", description: "Created a home automation system using IoT devices." },
    ],
    certifications: [
      { name: "Certified LabVIEW Associate Developer", issuer: "National Instruments", year: "2023" },
      { name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2023" },
    ],
    placements: [
      { company: "Renewable Tech Co.", role: "Electrical Engineer Intern", status: "Completed", year: "2023" },
      { company: "Innovative Solutions Inc.", role: "Research Intern", status: "Offered", year: "2024" },
    ],
  },
  {
    id: "STU2023003",
    name: "Emily Johnson",
    email: "emily.johnson@example.com",
    phone: "+1 (555) 234-5678",
    department: "Mechanical Engineering",
    year: "4th Year",
    cgpa: 3.9,
    image: "/placeholder.svg",
    about: "Highly motivated mechanical engineering student with strong skills in CAD and robotics. Aspiring to work in product design.",
    skills: [
      { name: "AutoCAD", level: 90 },
      { name: "SolidWorks", level: 85 },
      { name: "Robotics", level: 80 },
      { name: "Thermodynamics", level: 75 },
    ],
    education: [
      { degree: "B.Tech in Mechanical Engineering", institution: "Tech Institute", year: "2020-2024" },
      { degree: "High School Diploma", institution: "City High School", year: "2018-2020" },
    ],
    projects: [
      { name: "Robotic Arm Design", description: "Designed and built a robotic arm capable of performing simple tasks." },
      { name: "3D Printed Drone", description: "Created a drone prototype using 3D printing technology." },
    ],
    certifications: [
      { name: "Certified SolidWorks Associate", issuer: "Dassault Systèmes", year: "2023" },
      { name: "Lean Six Sigma Yellow Belt", issuer: "ASQ", year: "2022" },
    ],
    placements: [
      { company: "Mech Solutions Ltd.", role: "Mechanical Engineer Intern", status: "Completed", year: "2023" },
      { company: "Auto Innovators", role: "Design Engineer", status: "Offered", year: "2024" },
    ],
  },
  {
    id: "STU2023004",
    name: "Michael Brown",
    email: "michael.brown@example.com",
    phone: "+1 (555) 345-6789",
    department: "Civil Engineering",
    year: "4th Year",
    cgpa: 3.6,
    image: "/placeholder.svg",
    about: "Aspiring civil engineer with a focus on sustainable construction practices. Seeking practical experience in the field.",
    skills: [
      { name: "Project Management", level: 85 },
      { name: "AutoCAD", level: 80 },
      { name: "Structural Analysis", level: 75 },
      { name: "Environmental Engineering", level: 70 },
    ],
    education: [
      { degree: "B.Tech in Civil Engineering", institution: "National Engineering College", year: "2020-2024" },
      { degree: "High School Diploma", institution: "Regional High School", year: "2018-2020" },
    ],
    projects: [
      { name: "Green Building Project", description: "Designed a sustainable building model focusing on eco-friendly materials." },
      { name: "Bridge Design", description: "Created a bridge design using structural analysis software." },
    ],
    certifications: [
      { name: "Certified Project Management Professional (PMP)", issuer: "PMI", year: "2023" },
      { name: "LEED Green Associate", issuer: "USGBC", year: "2022" },
    ],
    placements: [
      { company: "Civil Works Inc.", role: "Site Engineer Intern", status: "Completed", year: "2023" },
      { company: "Eco Construction Co.", role: "Project Assistant", status: "Offered", year: "2024" },
    ],
  },
  {
    id: "STU2023005",
    name: "Sarah Davis",
    email: "sarah.davis@example.com",
    phone: "+1 (555) 456-7890",
    department: "Information Technology",
    year: "4th Year",
    cgpa: 3.7,
    image: "/placeholder.svg",
    about: "Information technology student with a strong interest in cybersecurity and data privacy. Looking for opportunities in tech firms.",
    skills: [
      { name: "Cybersecurity", level: 85 },
      { name: "Python", level: 80 },
      { name: "SQL", level: 75 },
      { name: "Network Security", level: 70 },
    ],
    education: [
      { degree: "B.Tech in Information Technology", institution: "State University", year: "2020-2024" },
      { degree: "High School Diploma", institution: "Community High School", year: "2018-2020" },
    ],
    projects: [
      { name: "Network Security Assessment", description: "Conducted a security assessment of a simulated network environment." },
      { name: "Data Encryption Tool", description: "Developed a Python tool for encrypting sensitive data." },
    ],
    certifications: [
      { name: "CompTIA Security+", issuer: "CompTIA", year: "2023" },
      { name: "Certified Ethical Hacker (CEH)", issuer: "EC-Council", year: "2022" },
    ],
    placements: [
      { company: "Cyber Defense Solutions", role: "Security Analyst Intern", status: "Completed", year: "2023" },
      { company: "Data Protectors Ltd.", role: "IT Intern", status: "Offered", year: "2024" },
    ],
  },
  // Additional student objects can be added similarly...
];



export default function PlacementBrochuresForStaffs() {
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleViewStudent = (student) => {
    setSelectedStudent(student)
    setIsModalOpen(true)
  }

  return (
      <div className="container mx-auto p-4 space-y-6">
        <h1 className="text-2xl font-bold mb-4">Student Profiles</h1>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Year</TableHead>
              <TableHead>CGPA</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {studentsData.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>{student.id}</TableCell>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.department}</TableCell>
                  <TableCell>{student.year}</TableCell>
                  <TableCell>{student.cgpa}</TableCell>
                  <TableCell>
                    <Button onClick={() => handleViewStudent(student)}>View</Button>
                  </TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Student Profile</DialogTitle>
              <DialogDescription>Detailed information about the student</DialogDescription>
            </DialogHeader>
            {selectedStudent && (
                <div className="mt-4 space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        <Avatar className="w-32 h-32">
                          <AvatarImage src={selectedStudent.image} alt={selectedStudent.name} />
                          <AvatarFallback>{selectedStudent.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                          <h2 className="text-3xl font-bold">{selectedStudent.name}</h2>
                          <p className="text-lg text-muted-foreground">{selectedStudent.department} - {selectedStudent.year}</p>
                          <p>Student ID: {selectedStudent.id}</p>
                          <p>Email: {selectedStudent.email}</p>
                          <p>Phone: {selectedStudent.phone}</p>
                          <p>CGPA: {selectedStudent.cgpa}</p>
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
                      <TabsTrigger value="certification">certification</TabsTrigger>
                    </TabsList>
                    <TabsContent value="about">
                      <Card>
                        <CardHeader>
                          <CardTitle>About {selectedStudent.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p>{selectedStudent.about}</p>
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
                              {selectedStudent.education.map((edu, index) => (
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
                    <TabsContent value="skills">
                      <Card>
                        <CardHeader>
                          <CardTitle>Technical Skills</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {selectedStudent.skills.map((skill, index) => (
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
                              {selectedStudent.placements.map((placement, index) => (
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
                    <TabsContent value="projects">
                      <Card className="mt-6">
                        <CardHeader>
                          <CardTitle>Projects</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="list-disc pl-5 space-y-2">
                            {selectedStudent.projects.map((project, index) => (
                                <li key={index}>
                                  <strong>{project.name}</strong>: {project.description}
                                </li>
                            ))}
                          </ul>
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
                            {selectedStudent.certifications.map((cert, index) => (
                                <li key={index}>
                                  {cert.name} - {cert.issuer} ({cert.year})
                                </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
  )
}