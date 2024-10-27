"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, ChevronDown, Menu, X } from 'lucide-react'

export default function RootLayout({ children }) {
    const [showSidebar, setShowSidebar] = useState(false)

    const handleLinkClick = () => {
        setShowSidebar(false)
    }

    return (
        <html lang="en">
        <body>
        <div className="flex flex-col min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-md p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="icon" onClick={() => setShowSidebar(!showSidebar)} className="md:hidden">
                            <Menu className="h-6 w-6" />
                        </Button>
                        <h1 className="text-lg font-bold hidden sm:block">
                            Centralized Career Resources
                        </h1>
                        <h1 className="text-base sm:hidden">
                            CCR
                        </h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" className="mr-2">
                            <Bell className="h-5 w-5" />
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="flex items-center space-x-2">
                                    <Avatar>
                                        <AvatarImage src="/placeholder.svg" alt="User" />
                                        <AvatarFallback>JD</AvatarFallback>
                                    </Avatar>
                                    <span className="hidden sm:inline">John Doe</span>
                                    <ChevronDown className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                    <Link href="/logout">Sign out</Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </header>

            {/* Body: Sidebar and Main content */}
            <div className="flex flex-1 relative">
                {/* Sidebar */}
                <aside
                    className={`fixed top-0 left-0 bg-white w-full h-full p-4 z-50 transition-transform transform ${
                        showSidebar ? 'translate-x-0' : '-translate-x-full'
                    } md:relative md:translate-x-0 md:w-64 md:h-auto md:p-4`}
                >
                    <Button variant="ghost" size="icon" onClick={() => setShowSidebar(false)} className="md:hidden">
                        <X className="h-6 w-6" />
                    </Button>

                    <nav className="mt-6 space-y-2">
                        <Link href="/admin/dashboard" onClick={handleLinkClick}>
                            <Button className="w-full justify-start text-white hover:bg-yellow-500">
                                Dashboard
                            </Button>
                        </Link>
                        <Link href="/admin/dashboard/upcomming-drives" onClick={handleLinkClick}>
                            <Button className="w-full justify-start mt-2 text-white hover:bg-yellow-500">
                                Upcoming Drives
                            </Button>
                        </Link>
                        <Link href="/admin/dashboard/registered-students" onClick={handleLinkClick}>
                            <Button className='w-full justify-start mt-2 text-white hover:bg-yellow-500'>
                                Registered Students
                            </Button>
                        </Link>
                        <Link href="/admin/dashboard/study-materials" onClick={handleLinkClick}>
                            <Button className="w-full justify-start mt-2 text-white hover:bg-yellow-500">
                                Study Materials
                            </Button>
                        </Link>
                        <Link href="/admin/dashboard/student-profiles" onClick={handleLinkClick}>
                            <Button className="w-full justify-start mt-2 text-white hover:bg-yellow-500">
                                Student Profiles
                            </Button>
                        </Link>
                        <Link href="/admin/dashboard/skills-chart" onClick={handleLinkClick}>
                            <Button className="w-full justify-start mt-2 text-white hover:bg-yellow-500">
                                Skills Chart
                            </Button>
                        </Link>
                    </nav>
                </aside>

                <main className="flex-1 p-4">
                    <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
                        {children}
                    </div>
                </main>
            </div>

            {/* Mobile bottom navigation */}
            <nav className="fixed bottom-0 left-0 w-full bg-white shadow-md md:hidden">
                <div className="flex justify-around py-4">
                    <Link href="/dashboard" className="text-gray-600 hover:text-black">
                        Dashboard
                    </Link>
                    <Link href="/admin/dashboard/upcomming-drives" className="text-gray-600 hover:text-black">
                        Drives
                    </Link>
                    <Link href="/admin/dashboard/student-profiles" className="text-gray-600 hover:text-black">
                        Students
                    </Link>
                    <Link href="/admin/dashboard/study-materials" className="text-gray-600 hover:text-black">
                        Materials
                    </Link>
                    <Link href="/admin/dashboard/skills-chart" className="text-gray-600 hover:text-black">
                        Skills
                    </Link>
                </div>
            </nav>
        </div>
        </body>
        </html>
    )
}