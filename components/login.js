'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from 'next/navigation';

export function LoginJs() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (username && password && role) {
      try {
          switch (data.role) {
            case "student": return router.push('/student/dashboard');
            case "staff": return router.push('/staffs/dashboard');
            case "principal": return router.push('/ccr/dashboard');
            case "vice-principal": return router.push('/ccr/dashboard');
            case "ccr": return router.push('/ccr/dashboard');
            default: return router.push('/');
          }

      } catch (error) {
        setError('Login failed. Please try again.'+error);
      }
    } else {
      setError('Invalid Username or Password. Please try again.');
    }
  };

  return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFA02B] p-4">
        <div className="bg-white p-6 rounded-lg shadow-md max-w-sm md:max-w-md w-full">
          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center">Login to Placement Management System</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your email"
                  required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select onValueChange={setRole} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="staff">Coordinators</SelectItem>
                  <SelectItem value="ccr">CCR Team</SelectItem>
                  <SelectItem value="principal">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full bg-[#FFA02B] hover:bg-[#E08000] text-white">
              Login
            </Button>
          </form>
          {error && <p className="mt-4 text-red-500 text-center">{error}</p>}
          <div className="mt-4 text-center">
            <a href="#" className="text-sm text-blue-600 hover:underline">Forgot Password?</a>
          </div>
        </div>
      </div>
  );
}
