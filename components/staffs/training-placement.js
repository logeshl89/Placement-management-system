'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin } from "lucide-react"

export function TrainingPlacement() {
  return (


      <main className="container mx-auto p-4 space-y-6">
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
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm text-gray-600">Location</span>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Training</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {['How to face an interview', 'Solving Aptitude Test', 'Personality Development', 'How to be a Team Player'].map((training, index) => (
                  <li key={index} className="flex justify-between p-2 bg-gray-50 rounded">
                    <span>{training}</span>
                    <span className="text-sm text-gray-600">15 Feb, 2020 | 11:00 AM to 01:00 PM</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recruiters (10)</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {[1, 2].map((_, index) => (
                  <li key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                      <div>
                        <div className="font-semibold">vmedulife Software Services</div>
                        <div className="text-sm text-gray-600">vmedulifesoftwareservices.com</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm text-gray-600">India</span>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

  )
}