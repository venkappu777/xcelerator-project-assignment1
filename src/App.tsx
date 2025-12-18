"use client";
import { JSX, useState } from 'react'
import './App.css'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";

export default function App():JSX.Element {
  type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};
  const [count, setCount] = useState(0)
const usersData: User[] = [
  { id: 1, name: "Hemanth", email: "hemanth@gmail.com", role: "Admin" },
  { id: 2, name: "Ravi", email: "ravi@gmail.com", role: "User" },
  { id: 3, name: "Suresh", email: "suresh@gmail.com", role: "Manager" },
  { id: 4, name: "Anil", email: "anil@gmail.com", role: "User" },
  { id: 5, name: "Venkatesh", email: "venkatesh@gmail.com", role: "Developer" },
];
 const [search, setSearch] = useState<string>("");
  const filteredUsers: User[] = usersData.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    
  <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Search Input */}
      <Input
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm"
      />

      {/* Users Table */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-left w-[200px]">Name</TableHead>
            <TableHead className="text-left w-[350px]">Email</TableHead>
            <TableHead className="text-left w-[150px]">Role</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="text-left font-medium">
                  {user.name}
                </TableCell>
                <TableCell className="text-left">{user.email}</TableCell>
                <TableCell className="text-left">{user.role}</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={3} className="text-center py-6">
                No users found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
    
  )
}








