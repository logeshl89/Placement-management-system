"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, ChevronDown, Menu, X,LayoutDashboard,GraduationCap,Calendar,Briefcase  } from 'lucide-react';

export default function LayoutJs({ children }) {
    const [showSidebar, setShowSidebar] = useState(false);

    // Function to close sidebar when a link is clicked (mobile)
    const handleLinkClick = () => {
        setShowSidebar(false);
    };

    return (
        <html lang="en">
        <body>
        <div className="flex flex-col min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-md p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        {/* Hamburger menu for mobile sidebar toggle */}
                        <Button variant="ghost" size="icon" onClick={() => setShowSidebar(!showSidebar)}>
                            <Menu className="h-6 w-6" />
                        </Button>
                        <h1 className="text-lg font-bold hidden sm:block">
                            Placement Management System
                        </h1>
                        <h1 className="text-base sm:hidden">
                            PMS
                        </h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        {/* Notification icon */}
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
                                    <span>John Doe</span>
                                    <ChevronDown className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel><Link href="/student/dashboard/my-account">My Account</Link></DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem><Link href="/student/dashboard/profile">Profile</Link></DropdownMenuItem>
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
                    {/* Close button for mobile */}
                    <Button variant="ghost" size="icon" onClick={() => setShowSidebar(false)} className="md:hidden">
                        <X className="h-6 w-6" />
                    </Button>

                    {/* Sidebar links */}
                    <nav className="mt-6 space-y-2">
                        <Link href="/student/dashboard" onClick={handleLinkClick}>
                            <Button className="w-full justify-start  text-white  hover:bg-yellow-500">
                                <LayoutDashboard className="h-5 w-5"/>
                                Dashboard
                            </Button>
                        </Link>
                        <Link href="/student/dashboard/event" onClick={handleLinkClick}>
                            <Button className="w-full justify-start mt-2  text-white hover:bg-yellow-500">
                                <Calendar className="h-5 w-5" />
                                Events
                            </Button>
                        </Link>
                        <Link href="/student/dashboard/placement" onClick={handleLinkClick}>
                            <Button className='w-full justify-start mt-2 text-white hover:bg-yellow-500'>
                                {/* eslint-disable-next-line react/jsx-no-undef */}
                                <Briefcase className="h-5 w-5" />
                                Placements
                            </Button>
                        </Link>
                        <Link href="/student/dashboard/training" onClick={handleLinkClick}>
                            <Button className="w-full justify-start mt-2 text-white hover:bg-yellow-500">

                                <GraduationCap className="h-5 w-5" />
                                Training
                            </Button>
                        </Link>
                        <Link href="/student/dashboard/news" onClick={handleLinkClick}>
                            <Button className="w-full justify-start mt-2 text-white hover:bg-yellow-500">

                                <GraduationCap className="h-5 w-5" />
                               News
                            </Button>
                        </Link>

                    </nav>
                </aside>


                <main className="flex-1 ">
                    <div className="bg-yellow-500 rounded-lg shadow-md p-4 md:p-6">
                        {children}
                    </div>
                </main>
            </div>

        </div>
        </body>
        </html>
    );
}
