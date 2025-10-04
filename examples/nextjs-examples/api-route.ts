// Next.js API Route Example
// File: pages/api/users/[id].ts

import { NextApiRequest, NextApiResponse } from 'next';

interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

// Mock data - in real app, this would come from a database
const users: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', isActive: true },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', isActive: false },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', isActive: true },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method, query } = req;
  const { id } = query;

  switch (method) {
    case 'GET':
      if (id) {
        // Get single user
        const user = users.find(u => u.id === parseInt(id as string));
        if (!user) {
          return res.status(404).json({ message: 'User not found' });
        }
        return res.status(200).json(user);
      } else {
        // Get all users
        return res.status(200).json(users);
      }

    case 'POST':
      const { name, email, isActive } = req.body;
      
      // Validation
      if (!name || !email) {
        return res.status(400).json({ message: 'Name and email are required' });
      }

      // Create new user
      const newUser: User = {
        id: users.length + 1,
        name,
        email,
        isActive: isActive || false
      };
      
      users.push(newUser);
      return res.status(201).json(newUser);

    case 'PUT':
      if (!id) {
        return res.status(400).json({ message: 'User ID is required' });
      }

      const userIndex = users.findIndex(u => u.id === parseInt(id as string));
      if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Update user
      users[userIndex] = { ...users[userIndex], ...req.body };
      return res.status(200).json(users[userIndex]);

    case 'DELETE':
      if (!id) {
        return res.status(400).json({ message: 'User ID is required' });
      }

      const deleteIndex = users.findIndex(u => u.id === parseInt(id as string));
      if (deleteIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
      }

      users.splice(deleteIndex, 1);
      return res.status(200).json({ message: 'User deleted successfully' });

    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
      return res.status(405).json({ message: `Method ${method} not allowed` });
  }
}
