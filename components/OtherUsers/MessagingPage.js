'use client';

import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { Select } from "@/components/ui/select";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import {Label} from "../ui/label";
import {SelectContent, SelectItem, SelectTrigger, SelectValue} from "../ui/select";

// Sample student data
const sampleStudents = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", company: "Company A", role: "Intern" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", company: "Company B", role: "Full-Time" },
    { id: 3, name: "Charlie Brown", email: "charlie@example.com", company: "Company A", role: "Intern" },
    { id: 4, name: "David Wilson", email: "david@example.com", company: "Company C", role: "Part-Time" },
];

export default function MessagingFunction() {
    const [students] = useState(sampleStudents);
    const [filteredStudents, setFilteredStudents] = useState(students);
    const [selectedRole, setSelectedRole] = useState('');
    const [subject, setSubject] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (selectedRole) {
            setFilteredStudents(students.filter(student => student.role === selectedRole));
        } else {
            setFilteredStudents(students);
        }
    }, [selectedRole, students]);

    const handleSendMessage = () => {
        // Here, you can implement the logic to send the message
        console.log('Message Sent:', { subject, description, selectedRole });
        // Reset form fields
        setSubject('');
        setDescription('');
        setSelectedRole('');
    };

    return (
        <div className="container mx-auto p-4">
            <Card>
                <CardHeader>
                    <CardTitle>Messaging Page</CardTitle>
                </CardHeader>
                <CardContent>
                        <div className="space-y-2">
                            <Label htmlFor="role">Role</Label>
                            <Select onValueChange={setSelectedRole} required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select your role"/>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Members</SelectItem>
                                    <SelectItem value="student">Student</SelectItem>
                                    <SelectItem value="staff">Staff</SelectItem>
                                    <SelectItem value="principal">Principal</SelectItem>
                                    <SelectItem value="vice-principal">Vice-Principal</SelectItem>
                                    <SelectItem value="ccr">CCR</SelectItem>
                                </SelectContent>
                            </Select>

                        <input
                            type="text"
                            placeholder="Subject"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="border border-gray-300 rounded px-4 py-2 mb-2 w-full"
                        />
                        <textarea
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="border border-gray-300 rounded px-4 py-2 mb-4 w-full h-24"
                        />
                        <Button onClick={handleSendMessage}>Send Message</Button>
                    </div>


                </CardContent>
            </Card>
        </div>
    );
}
