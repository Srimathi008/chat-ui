import React from 'react';
import { Search, MoreVertical, Plus, Settings } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Chat, User } from '@/src/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface SidebarProps {
  currentUser: User;
  chats: Chat[];
  activeChatId?: string;
  onChatSelect: (chatId: string) => void;
  className?: string;
}

export function Sidebar({ currentUser, chats, activeChatId, onChatSelect, className }: SidebarProps) {
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredChats = chats.filter((chat) =>
    chat.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={cn("flex flex-col h-full bg-background border-r", className)}>
      {/* Header */}
      <div className="p-4 flex items-center justify-between bg-muted/30">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-10 w-10 border-2 border-primary/10">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
            </Avatar>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold leading-none">{currentUser.name}</p>
            <p className="text-xs text-muted-foreground mt-1">Online</p>
          </div>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Plus className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search chats..."
            className="pl-9 bg-muted/50 border-none focus-visible:ring-1"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Chat List */}
      <ScrollArea className="flex-1">
        <div className="px-2 pb-4">
          {filteredChats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => onChatSelect(chat.id)}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group text-left",
                activeChatId === chat.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "hover:bg-muted"
              )}
            >
              <div className="relative flex-shrink-0">
                <Avatar className="h-12 w-12 border-2 border-background">
                  <AvatarImage src={chat.user.avatar} alt={chat.user.name} />
                  <AvatarFallback>{chat.user.name[0]}</AvatarFallback>
                </Avatar>
                {chat.user.status === 'online' && (
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-background rounded-full" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold truncate">{chat.user.name}</h3>
                  <span className={cn(
                    "text-[10px]",
                    activeChatId === chat.id ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>
                    {format(new Date(chat.lastMessage.timestamp), 'HH:mm')}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className={cn(
                    "text-xs truncate pr-2",
                    activeChatId === chat.id ? "text-primary-foreground/80" : "text-muted-foreground"
                  )}>
                    {chat.lastMessage.text}
                  </p>
                  {chat.unreadCount > 0 && activeChatId !== chat.id && (
                    <Badge className="h-5 min-w-5 flex items-center justify-center p-0 text-[10px] bg-primary text-primary-foreground border-none">
                      {chat.unreadCount}
                    </Badge>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
