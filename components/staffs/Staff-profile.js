'use client'

import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Mail, Phone, Award } from 'lucide-react'

// This would typically come from an API or database
const staffMember = {
    name: "Dr. Jane Smith",
    title: "Head of Computer Science Department",
    email: "jane.smith@university.edu",
    phone: "+1 (555) 123-4567",
    image: "/placeholder.svg",
    bio: "Dr. Jane Smith is a seasoned educator with over 15 years of experience in computer science education and research. She is passionate about fostering innovation and preparing students for the challenges of the tech industry.",
    skills: [
        { name: "Leadership", level: 90 },
        { name: "Curriculum Development", level: 85 },
        { name: "Research", level: 95 },
        { name: "Student Mentoring", level: 80 },
        { name: "Industry Collaboration", level: 75 },
    ],
    experience: [
        {
            title: "Head of Computer Science Department",
            organization: "University Name",
            duration: "2018 - Present",
            achievements: [
                "Led department to top 10 ranking in national assessments",
                "Established 5 new industry partnerships for student internships",
                "Increased research funding by 30% through grant applications",
            ],
        },
        {
            title: "Associate Professor",
            organization: "Previous University",
            duration: "2010 - 2018",
            achievements: [
                "Published 25+ research papers in top-tier journals",
                "Developed new curriculum for AI and Machine Learning courses",
                "Mentored over 50 graduate students in research projects",
            ],
        },
    ],
    education: [
        { degree: "Ph.D. in Computer Science", institution: "Stanford University", year: "2005" },
        { degree: "M.S. in Computer Engineering", institution: "MIT", year: "2000" },
        { degree: "B.S. in Computer Science", institution: "University of California, Berkeley", year: "1998" },
    ],
    projects: [
        { name: "AI Ethics Framework", description: "Developed guidelines for ethical AI implementation in academia and industry" },
        { name: "Smart Campus Initiative", description: "Led a team to implement IoT solutions across the university campus" },
        { name: "CS4All Program", description: "Created an outreach program to introduce computer science to underrepresented groups" },
    ],
    affiliations: [
        { organization: "ACM (Association for Computing Machinery)", role: "Senior Member" },
        { organization: "IEEE Computer Society", role: "Board Member" },
        { organization: "National Center for Women & Information Technology", role: "Academic Alliance Member" },
    ],
    awards: [
        { name: "Outstanding Educator Award", year: "2022" },
        { name: "Best Paper Award - International Conference on AI in Education", year: "2020" },
        { name: "University Research Excellence Award", year: "2019" },
    ],
    testimonials: [
        { quote: "Dr. Smith's guidance was instrumental in shaping my career in AI. Her mentorship goes beyond academics.", author: "Alex Johnson, AI Researcher at Google" },
        { quote: "Jane's innovative teaching methods and industry connections provide students with unparalleled learning experiences.", author: "Prof. Michael Lee, Dean of Engineering" },
    ],
}

export default function StaffProfile() {
    return (
        <div className="container mx-auto p-4 space-y-6">
            <Card>
                <CardContent className="flex flex-col md:flex-row items-center p-6 space-y-4 md:space-y-0 md:space-x-6">
                    <Avatar className="w-32 h-32">
                        <AvatarImage src={staffMember.image} alt={staffMember.name} />
                        <AvatarFallback>{staffMember.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl font-bold">{staffMember.name}</h1>
                        <p className="text-xl text-muted-foreground">{staffMember.title}</p>
                        <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-4 mt-2">
                            <div className="flex items-center">
                                <Mail className="w-4 h-4 mr-2" />
                                <a href={`mailto:${staffMember.email}`} className="text-blue-600 hover:underline">{staffMember.email}</a>
                            </div>
                            <div className="flex items-center">
                                <Phone className="w-4 h-4 mr-2" />
                                <a href={`tel:${staffMember.phone}`} className="text-blue-600 hover:underline">{staffMember.phone}</a>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="about" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                    <TabsTrigger value="about">About</TabsTrigger>
                    <TabsTrigger value="experience">Experience & Education</TabsTrigger>
                    <TabsTrigger value="projects">Projects & Affiliations</TabsTrigger>
                    <TabsTrigger value="achievements">Achievements</TabsTrigger>
                </TabsList>
                <TabsContent value="about">
                    <Card>
                        <CardHeader>
                            <CardTitle>About</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{staffMember.bio}</p>
                            <h3 className="font-semibold mt-4 mb-2">Skills</h3>
                            <div className="space-y-2">
                                {staffMember.skills.map((skill, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between mb-1">
                                            <span className="text-sm font-medium">{skill.name}</span>
                                            <span className="text-sm font-medium">{skill.level}%</span>
                                        </div>
                                        <Progress value={skill.level} className="w-full" />
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="experience">
                    <Card>
                        <CardHeader>
                            <CardTitle>Experience</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {staffMember.experience.map((exp, index) => (
                                <div key={index} className="mb-4">
                                    <h3 className="font-semibold">{exp.title}</h3>
                                    <p className="text-sm text-muted-foreground">{exp.organization} | {exp.duration}</p>
                                    <ul className="list-disc list-inside mt-2">
                                        {exp.achievements.map((achievement, i) => (
                                            <li key={i} className="text-sm">{achievement}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    <Card className="mt-4">
                        <CardHeader>
                            <CardTitle>Education</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {staffMember.education.map((edu, index) => (
                                <div key={index} className="mb-2">
                                    <h3 className="font-semibold">{edu.degree}</h3>
                                    <p className="text-sm text-muted-foreground">{edu.institution}, {edu.year}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="projects">
                    <Card>
                        <CardHeader>
                            <CardTitle>Projects</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {staffMember.projects.map((project, index) => (
                                <div key={index} className="mb-4">
                                    <h3 className="font-semibold">{project.name}</h3>
                                    <p className="text-sm text-muted-foreground">{project.description}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    <Card className="mt-4">
                        <CardHeader>
                            <CardTitle>Professional Affiliations</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {staffMember.affiliations.map((affiliation, index) => (
                                <div key={index} className="mb-2">
                                    <h3 className="font-semibold">{affiliation.organization}</h3>
                                    <p className="text-sm text-muted-foreground">{affiliation.role}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="achievements">
                    <Card>
                        <CardHeader>
                            <CardTitle>Awards and Recognition</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {staffMember.awards.map((award, index) => (
                                <div key={index} className="mb-2 flex items-center">
                                    <Award className="w-5 h-5 mr-2 text-yellow-500" />
                                    <div>
                                        <h3 className="font-semibold">{award.name}</h3>
                                        <p className="text-sm text-muted-foreground">{award.year}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    <Card className="mt-4">
                        <CardHeader>
                            <CardTitle>Testimonials</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {staffMember.testimonials.map((testimonial, index) => (
                                <div key={index} className="mb-4">
                                    <p className="italic">{testimonial.quote}</p>
                                    <p className="text-sm text-muted-foreground mt-1">- {testimonial.author}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}