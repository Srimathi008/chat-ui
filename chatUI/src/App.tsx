/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { currentUser, mockChats, mockMessages } from './mockData';
import { Message } from './types';
import { cn } from '@/lib/utils';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function App() {
  const [activeChatId, setActiveChatId] = React.useState<string | undefined>(undefined);
  const [messages, setMessages] = React.useState<Record<string, Message[]>>(mockMessages);
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [isMobileListVisible, setIsMobileListVisible] = React.useState(true);

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const activeChat = mockChats.find((c) => c.id === activeChatId);
  const activeMessages = activeChatId ? messages[activeChatId] || [] : [];

  const handleSendMessage = (text: string) => {
    if (!activeChatId) return;

    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: currentUser.id,
      text,
      timestamp: new Date().toISOString(),
      status: 'sent',
    };

    setMessages((prev) => ({
      ...prev,
      [activeChatId]: [...(prev[activeChatId] || []), newMessage],
    }));
  };

  const handleChatSelect = (chatId: string) => {
    setActiveChatId(chatId);
    setIsMobileListVisible(false);
  };

  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden font-sans">
      {/* Dark Mode Toggle - Floating */}
      <div className="fixed bottom-24 right-6 z-50 md:bottom-6">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full shadow-xl bg-background/80 backdrop-blur-md border-primary/20"
          onClick={() => setIsDarkMode(!isDarkMode)}
        >
          {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>

      <div className="flex w-full h-full relative">
        {/* Sidebar */}
        <Sidebar
          currentUser={currentUser}
          chats={mockChats}
          activeChatId={activeChatId}
          onChatSelect={handleChatSelect}
          className={cn(
            "w-full md:w-80 lg:w-96 flex-shrink-0 transition-all duration-300",
            !isMobileListVisible && "hidden md:flex"
          )}
        />

        {/* Chat Window */}
        <ChatWindow
          chat={activeChat}
          messages={activeMessages}
          currentUser={currentUser}
          onSendMessage={handleSendMessage}
          onBack={() => setIsMobileListVisible(true)}
          className={cn(
            "flex-1 transition-all duration-300",
            isMobileListVisible && "hidden md:flex"
          )}
        />
      </div>
    </div>
  );
}
