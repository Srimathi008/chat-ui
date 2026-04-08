import { Chat, Message, User } from './types';

export const currentUser: User = {
  id: 'me',
  name: 'Alex Johnson',
  avatar: 'https://picsum.photos/seed/alex/200',
  status: 'online',
};

export const mockChats: Chat[] = [
  {
    id: '1',
    user: {
      id: 'u1',
      name: 'Sarah Wilson',
      avatar: 'https://picsum.photos/seed/sarah/200',
      status: 'online',
    },
    lastMessage: {
      id: 'm1',
      senderId: 'u1',
      text: 'Hey! Are we still on for the meeting tomorrow?',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      status: 'read',
    },
    unreadCount: 2,
  },
  {
    id: '2',
    user: {
      id: 'u2',
      name: 'David Chen',
      avatar: 'https://picsum.photos/seed/david/200',
      status: 'offline',
      lastSeen: '2 hours ago',
    },
    lastMessage: {
      id: 'm2',
      senderId: 'me',
      text: 'The designs look great, thanks!',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      status: 'read',
    },
    unreadCount: 0,
  },
  {
    id: '3',
    user: {
      id: 'u3',
      name: 'Design Team',
      avatar: 'https://picsum.photos/seed/team/200',
      status: 'online',
    },
    lastMessage: {
      id: 'm3',
      senderId: 'u3',
      text: 'New assets uploaded to the folder.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      status: 'delivered',
    },
    unreadCount: 0,
  },
  {
    id: '4',
    user: {
      id: 'u4',
      name: 'Elena Rodriguez',
      avatar: 'https://picsum.photos/seed/elena/200',
      status: 'away',
    },
    lastMessage: {
      id: 'm4',
      senderId: 'u4',
      text: 'Can you check the latest PR?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      status: 'read',
    },
    unreadCount: 5,
  },
];

export const mockMessages: Record<string, Message[]> = {
  '1': [
    {
      id: '1-1',
      senderId: 'u1',
      text: 'Hi Alex!',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      status: 'read',
    },
    {
      id: '1-2',
      senderId: 'me',
      text: 'Hey Sarah, how is it going?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1.5).toISOString(),
      status: 'read',
    },
    {
      id: '1-3',
      senderId: 'u1',
      text: 'Going well! Just finishing up the report.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString(),
      status: 'read',
    },
    {
      id: '1-4',
      senderId: 'u1',
      text: 'Hey! Are we still on for the meeting tomorrow?',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      status: 'read',
    },
  ],
};
