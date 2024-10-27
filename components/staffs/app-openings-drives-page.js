'use client'

import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {SelectContent, SelectItem, SelectTrigger, SelectValue} from "../ui/select";

export function AddInternshipComponent() {
  const [ duration,setTiming] = useState('');
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    requirements: "",
    type: "Full-time",
    startDate: "",
    endDate: "",
    isPaid: "yes",
    stipend: "",
    eligibility: "",
    duration: "",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Internship data submitted:", formData)
    // Here you would typically send the data to your backend
  }

  return (
      <div className="container mx-auto p-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Add New Internship</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Internship Title</Label>
                  <Input
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="requirements">Requirements</Label>
                <Textarea
                    id="requirements"
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleInputChange}
                    required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Select onValueChange={setTiming} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your Duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Full-Time</SelectItem>
                      <SelectItem value="staff">Part-Time</SelectItem>
                      <SelectItem value="principal">Others</SelectItem>
                    </SelectContent>
                  </Select>

                </div>
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                      id="startDate"
                      name="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                      id="endDate"
                      name="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={handleInputChange}
                      required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Is this a paid internship?</Label>
                <RadioGroup
                    name="isPaid"
                    value={formData.isPaid}
                    onValueChange={(value) => handleInputChange({ target: { name: 'isPaid', value } })}
                    className="flex space-x-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="paid-yes" />
                    <Label htmlFor="paid-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="paid-no" />
                    <Label htmlFor="paid-no">No</Label>
                  </div>
                </RadioGroup>
              </div>
              {formData.isPaid === "yes" && (
                  <div className="space-y-2">
                    <Label htmlFor="stipend">Stipend (per month)</Label>
                    <Input
                        id="stipend"
                        name="stipend"
                        type="number"
                        value={formData.stipend}
                        onChange={handleInputChange}
                        placeholder="Enter amount"
                    />
                  </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="eligibility">Eligibility Criteria</Label>
                <Textarea
                    id="eligibility"
                    name="eligibility"
                    value={formData.eligibility}
                    onChange={handleInputChange}
                    placeholder="e.g., 'Open to 3rd year Computer Science students'"
                    required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="e.g., '3 months' or '6 weeks'"
                    required
                />
              </div>
              <Button type="submit" className="w-full">Add Internship</Button>
            </form>
          </CardContent>
        </Card>
      </div>
  )
}