'use client'

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Select } from "@/components/ui/select"
import {SelectContent, SelectItem, SelectTrigger, SelectValue} from "../ui/select";

export default function Profile() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        altEmail: "",
        altPhone: "",
        tenthPercentage: "",
        twelfthPercentage: "",
        cgpa: "",
        dob: "",
        photo: null,
        arrears: "",
        historyArrears: "",
        address: "",
        linkedin: "",
        achievements: "",
        batch: "",
        department: "",
        about: "",
        academic: "",
        skills: "",
        projects: [],
        certifications: [],
        studentId: ""
    })
    const [ setDepartment] = useState('');

    const [isProjectModalOpen, setProjectModalOpen] = useState(false)
    const [isCertModalOpen, setCertModalOpen] = useState(false)
    const [projectInput, setProjectInput] = useState({ title: "", subtitle: "", description: "", link: "" })
    const [certInput, setCertInput] = useState({ certificate: "", additionalInfo: "", duration: "" })

    const handleInputChange = (e) => {
        const { name, value, type } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'file' ? e.target.files[0] : value
        }))
    }

    const handleAddProject = (e) => {
        e.preventDefault()
        if (projectInput.title.trim() === "" || projectInput.link.trim() === "") {
            alert("Please fill out the required fields: Project Title and Link.")
            return
        }
        setFormData(prev => ({
            ...prev,
            projects: [...prev.projects, projectInput]
        }))
        setProjectInput({ title: "", subtitle: "", description: "", link: "" })
        setProjectModalOpen(false)
    }

    const handleAddCertification = (e) => {
        e.preventDefault()
        if (certInput.certificate.trim() === "") {
            alert("Please fill out the required field: Certificate.")
            return
        }
        setFormData(prev => ({
            ...prev,
            certifications: [...prev.certifications, certInput]
        }))
        setCertInput({ certificate: "", additionalInfo: "", duration: "" })
        setCertModalOpen(false)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Form submitted:", formData)
        // Here you would typically send the data to your backend
    }

    return (
        <div className="mx-auto space-y-4 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-center">Your Profile</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="Ram" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Laxman" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="abc@example.com" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="altEmail">Alternate Email</Label>
                    <Input id="altEmail" name="altEmail" type="email" value={formData.altEmail} onChange={handleInputChange} placeholder="alternate@example.com" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="altPhone">Alternate Phone (WhatsApp)</Label>
                    <Input id="altPhone" name="altPhone" type="tel" value={formData.altPhone} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="tenthPercentage">10th Percentage</Label>
                    <Input id="tenthPercentage" name="tenthPercentage" type="number" min="0" max="100" step="0.01" value={formData.tenthPercentage} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="twelfthPercentage">12th Percentage</Label>
                    <Input id="twelfthPercentage" name="twelfthPercentage" type="number" min="0" max="100" step="0.01" value={formData.twelfthPercentage} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="cgpa">Latest CGPA</Label>
                    <Input id="cgpa" name="cgpa" type="number" min="0" max="10" step="0.01" value={formData.cgpa} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input id="dob" name="dob" type="date" value={formData.dob} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="photo">Photo</Label>
                    <Input id="photo" name="photo" type="file" accept="image/*" onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="arrears">Number of Current Arrears</Label>
                    <Input id="arrears" name="arrears" type="number" min="0" value={formData.arrears} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="historyArrears">Number of Historical Arrears</Label>
                    <Input id="historyArrears" name="historyArrears" type="number" min="0" value={formData.historyArrears} onChange={handleInputChange} />
                </div>
                <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea id="address" name="address" value={formData.address} onChange={handleInputChange} placeholder="Your address..." />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="linkedin">LinkedIn Profile</Label>
                    <Input id="linkedin" name="linkedin" type="url" value={formData.linkedin} onChange={handleInputChange} placeholder="https://linkedin.com/in/your-profile" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="achievements">Achievements (KG - Different Levels)</Label>
                    <Textarea id="achievements" name="achievements" value={formData.achievements} onChange={handleInputChange} placeholder="List your achievements..." />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="batch">Batch</Label>
                    <Input id="batch" name="batch" value={formData.batch} onChange={handleInputChange} placeholder="2020-2024" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="department">Select the department</Label>
                    <Select onValueChange={setDepartment} required>
                        <SelectTrigger>
                            <SelectValue placeholder="Select your Department" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ECE">ECE</SelectItem>
                            <SelectItem value="staff">CSE</SelectItem>
                            <SelectItem value="ccr">AI</SelectItem>
                            <SelectItem value="principal">CSBS</SelectItem>
                            <SelectItem value="principal">CIVIL</SelectItem>
                            <SelectItem value="principal">MECH</SelectItem>
                        </SelectContent>
                    </Select>

                </div>

                <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="about">About Me</Label>
                    <Textarea id="about" name="about" value={formData.about} onChange={handleInputChange} placeholder="Tell us about yourself..." />
                </div>
                <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="academic">Academic Background</Label>
                    <Textarea id="academic" name="academic" value={formData.academic} onChange={handleInputChange} placeholder="Describe your academic background..." />
                </div>
                <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="skills">Skills</Label>
                    <Textarea id="skills" name="skills" value={formData.skills} onChange={handleInputChange} placeholder="List your skills..." />
                </div>
                <div className="space-y-2 md:col-span-2">
                    <Label>Certifications</Label>
                    {formData.certifications.map((cert, index) => (
                        <div key={index} className="p-2 bg-gray-100 rounded">
                            <p><strong>Certificate:</strong> {cert.certificate}</p>
                            {cert.additionalInfo && <p><strong>Additional Info:</strong> {cert.additionalInfo}</p>}
                            {cert.duration && <p><strong>Duration:</strong> {cert.duration}</p>}
                        </div>
                    ))}
                    <Button type="button" onClick={() => setCertModalOpen(true)} className="mt-2">Add Certification</Button>
                </div>
                <div className="space-y-2 md:col-span-2">
                    <Label>Projects</Label>
                    {formData.projects.map((project, index) => (
                        <div key={index} className="p-2 bg-gray-100 rounded">
                            <p><strong>Title:</strong> {project.title}</p>
                            {project.subtitle && <p><strong>Subtitle:</strong> {project.subtitle}</p>}
                            {project.description && <p><strong>Description:</strong> {project.description}</p>}
                            {project.link && <p><strong>Link:</strong> <a href={project.link} target="_blank" rel="noopener noreferrer">{project.link}</a></p>}
                        </div>
                    ))}
                    <Button type="button" onClick={() => setProjectModalOpen(true)} className="mt-2">Add Project</Button>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="studentId">Student ID</Label>
                    <Input id="studentId" name="studentId" value={formData.studentId} onChange={handleInputChange} placeholder="Your Student ID" />
                </div>
                <div className="md:col-span-2">
                    <Button type="submit" className="w-full">Update Profile</Button>
                </div>
            </form>

            {isProjectModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <form onSubmit={handleAddProject} className="bg-white p-6 rounded-lg space-y-4 max-w-lg w-full">
                        <h3 className="text-lg font-bold">Add Project</h3>
                        <div className="space-y-2">
                            <Label htmlFor="projectTitle">Project Title</Label>
                            <Input
                                id="projectTitle"
                                value={projectInput.title}
                                onChange={(e) => setProjectInput({ ...projectInput, title: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="projectSubtitle">Subtitle (Optional)</Label>
                            <Input
                                id="projectSubtitle"
                                value={projectInput.subtitle}
                                onChange={(e) => setProjectInput({ ...projectInput, subtitle: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="projectDescription">Description (Optional)</Label>
                            <Textarea
                                id="projectDescription"
                                value={projectInput.description}
                                onChange={(e) => setProjectInput({ ...projectInput, description: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="projectLink">Link</Label>
                            <Input
                                id="projectLink"
                                value={projectInput.link}
                                onChange={(e) => setProjectInput({ ...projectInput, link: e.target.value })}
                                placeholder="https://example.com"
                                required
                            />
                        </div>
                        <div className="flex justify-end space-x-2">
                            <Button type="button" onClick={() => setProjectModalOpen(false)}>Cancel</Button>
                            <Button type="submit">Add</Button>
                        </div>
                    </form>
                </div>
            )}

            {isCertModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <form onSubmit={handleAddCertification} className="bg-white p-6 rounded-lg space-y-4 max-w-lg w-full">
                        <h3 className="text-lg font-bold">Add Certification</h3>
                        <div className="space-y-2">
                            <Label htmlFor="certName">Certificate</Label>
                            <Input
                                id="certName"
                                value={certInput.certificate}
                                onChange={(e) => setCertInput({ ...certInput, certificate: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="certInfo">Additional Information (Optional)</Label>
                            <Textarea
                                id="certInfo"
                                value={certInput.additionalInfo}
                                onChange={(e) => setCertInput({ ...certInput, additionalInfo: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="certDuration">Duration (Optional)</Label>
                            <Input
                                id="certDuration"
                                value={certInput.duration}
                                onChange={(e) => setCertInput({ ...certInput, duration: e.target.value })}
                            />
                        </div>
                        <div className="flex justify-end space-x-2">
                            <Button type="button" onClick={() => setCertModalOpen(false)}>Cancel</Button>
                            <Button type="submit">Add</Button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    )
}