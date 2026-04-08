import React from 'react';
import { Phone, Video, Search, MoreVertical, Paperclip, Smile, Mic, Send, Check, CheckCheck, ArrowLeft } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Chat, Message, User } from '@/src/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface ChatWindowProps {
  chat?: Chat;
  messages: Message[];
  currentUser: User;
  onSendMessage: (text: string) => void;
  onBack?: () => void;
  className?: string;
}

export function ChatWindow({ chat, messages, currentUser, onSendMessage, onBack, className }: ChatWindowProps) {
  const [inputText, setInputText] = React.useState('');
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  const handleSend = () => {
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText('');
    }
  };

  if (!chat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-muted/10 text-center p-8">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <Send className="h-10 w-10 text-primary" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Lumina Chat</h2>
        <p className="text-muted-foreground max-w-xs">
          Select a conversation from the sidebar to start messaging.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b bg-background/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          {onBack && (
            <Button variant="ghost" size="icon" className="md:hidden" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          <div className="relative">
            <Avatar className="h-10 w-10 border border-primary/10">
              <AvatarImage src={chat.user.avatar} alt={chat.user.name} />
              <AvatarFallback>{chat.user.name[0]}</AvatarFallback>
            </Avatar>
            {chat.user.status === 'online' && (
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
            )}
          </div>
          <div>
            <h3 className="text-sm font-semibold leading-none">{chat.user.name}</h3>
            <p className="text-[10px] text-muted-foreground mt-1">
              {chat.user.status === 'online' ? 'Online' : `Last seen ${chat.user.lastSeen || 'recently'}`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full hidden sm:flex">
                  <Phone className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Voice Call</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full hidden sm:flex">
                  <Video className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Video Call</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Search className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Search Messages</TooltipContent>
            </Tooltip>
            <Button variant="ghost" size="icon" className="rounded-full">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </TooltipProvider>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea ref={scrollRef} className="flex-1 chat-bg p-4">
        <div className="flex flex-col gap-4 min-h-full justify-end pb-4">
          <AnimatePresence initial={false}>
            {messages.map((msg, index) => {
              const isMe = msg.senderId === currentUser.id;
              const showAvatar = index === 0 || messages[index - 1].senderId !== msg.senderId;

              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={cn(
                    "flex items-end gap-2 max-w-[85%] sm:max-w-[70%]",
                    isMe ? "ml-auto flex-row-reverse" : "mr-auto"
                  )}
                >
                  {!isMe && (
                    <div className="w-8 flex-shrink-0">
                      {showAvatar ? (
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={chat.user.avatar} />
                          <AvatarFallback>{chat.user.name[0]}</AvatarFallback>
                        </Avatar>
                      ) : (
                        <div className="w-8" />
                      )}
                    </div>
                  )}
                  <div
                    className={cn(
                      "relative px-4 py-2 rounded-2xl text-sm shadow-sm",
                      isMe
                        ? "bg-primary text-primary-foreground rounded-br-none"
                        : "bg-card text-card-foreground rounded-bl-none border border-border/50"
                    )}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <div className={cn(
                      "flex items-center justify-end gap-1 mt-1 text-[10px]",
                      isMe ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}>
                      <span>{format(new Date(msg.timestamp), 'HH:mm')}</span>
                      {isMe && (
                        <span>
                          {msg.status === 'read' ? (
                            <CheckCheck className="h-3 w-3" />
                          ) : (
                            <Check className="h-3 w-3" />
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 bg-background border-t">
        <div className="flex items-center gap-2 max-w-5xl mx-auto">
          <Button variant="ghost" size="icon" className="rounded-full flex-shrink-0">
            <Paperclip className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full flex-shrink-0 hidden sm:flex">
            <Smile className="h-5 w-5" />
          </Button>
          <div className="flex-1 relative">
            <Input
              placeholder="Type a message..."
              className="rounded-full bg-muted/50 border-none px-6 py-6 focus-visible:ring-1"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
          </div>
          <motion.div whileTap={{ scale: 0.9 }}>
            <Button
              size="icon"
              className="rounded-full h-12 w-12 flex-shrink-0 shadow-lg shadow-primary/20"
              onClick={handleSend}
            >
              {inputText.trim() ? (
                <Send className="h-5 w-5" />
              ) : (
                <Mic className="h-5 w-5" />
              )}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
