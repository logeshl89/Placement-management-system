'use client'

import React from 'react'
import Link from 'next/link'
import { Inter } from 'next/font/google'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, ChevronDown, LayoutDashboard, Calendar, BookOpen, Users, BarChart, MessageSquare } from 'lucide-react'

const inter = Inter({ subsets: ['latin'] })



export default function Layout({
                           children,
                       }: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
        <body className={inter.className}>
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md">
                <div className="p-4">
                    <h1 className="text-2xl font-bold">CCR & VP Portal</h1>
                </div>
                <nav className="mt-6">
                    <Link href="/ccr/dashboard" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-200">
                        <LayoutDashboard className="mr-3 h-5 w-5" />
                        Dashboard
                    </Link>
                    <Link href="/ccr/dashboard/upcomming-drive" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-200">
                        <Calendar className="mr-3 h-5 w-5" />
                        Upcoming Drives
                    </Link>
                    <Link href="/ccr/dashboard/study-materials" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-200">
                        <BookOpen className="mr-3 h-5 w-5" />
                        Study Materials
                    </Link>
                    <Link href="/ccr/dashboard/registered-students" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-200">
                        <Users className="mr-3 h-5 w-5" />
                        Registered Students
                    </Link>
                    <Link href="/ccr/dashboard/analytics" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-200">
                        <BarChart className="mr-3 h-5 w-5" />
                        Analytics
                    </Link>
                    <Link href="/ccr/dashboard/messages" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-200">
                        <MessageSquare className="mr-3 h-5 w-5" />
                        Messages
                    </Link>
                </nav>
            </aside>

            {/* Main content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="bg-white shadow-sm z-10">
                    <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate">
                                CCR & VP Dashboard
                            </h2>
                            <div className="flex items-center">
                                <Button variant="outline" size="icon" className="mr-4">
                                    <Bell className="h-4 w-4" />
                                </Button>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="flex items-center space-x-2">
                                            <Avatar>
                                                <AvatarImage src="/placeholder.svg" alt="User" />
                                                <AvatarFallback>JD</AvatarFallback>
                                            </Avatar>
                                            <span>John Doe</span>
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem>Profile</DropdownMenuItem>
                                        <DropdownMenuItem>Settings</DropdownMenuItem>
                                        <DropdownMenuItem>Sign out</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto bg-gray-100 p-4">
                    {children}
                </main>
            </div>
        </div>
        </body>
        </html>
    )
}