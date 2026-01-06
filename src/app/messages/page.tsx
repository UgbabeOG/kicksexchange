import { users } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Search, Send, Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";

const conversations = [
  { user: users[0], lastMessage: "Hey, is this still available?", time: "5m", unread: 2, active: true },
  { user: users[1], lastMessage: "Perfect, I'll ship it out tomorrow.", time: "1h", unread: 0, active: false },
  { user: users[2], lastMessage: "Can you send more pics?", time: "3d", unread: 0, active: false },
];

const messages = [
    { from: 'other', text: 'Hey, is the Urban Runner Pro in size 10 still available?', time: '10:30 AM' },
    { from: 'me', text: 'Yes it is! Brand new in box.', time: '10:31 AM' },
    { from: 'other', text: 'Awesome! Would you consider $170?', time: '10:32 AM' },
];

export default function MessagesPage() {
  const getInitial = (name: string) => name.charAt(0).toUpperCase();

  return (
    <div className="container mx-auto p-4 h-[calc(100vh-4rem)]">
      <Card className="h-full flex">
        {/* Sidebar with conversations */}
        <div className="w-1/3 border-r flex flex-col">
          <div className="p-4 border-b">
            <h2 className="font-headline text-2xl font-bold tracking-tight">Chats</h2>
             <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search messages..." className="pl-10" />
            </div>
          </div>
          <ScrollArea className="flex-1">
            {conversations.map((convo, i) => (
              <div key={i} className={cn("flex items-center space-x-4 p-4 cursor-pointer hover:bg-muted/50", convo.active && "bg-muted")}>
                <Avatar>
                  <AvatarImage src={convo.user.avatarUrl} alt={convo.user.name} />
                  <AvatarFallback>{getInitial(convo.user.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold truncate">{convo.user.name}</p>
                    <p className="text-xs text-muted-foreground">{convo.time}</p>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-sm text-muted-foreground truncate">{convo.lastMessage}</p>
                    {convo.unread > 0 && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                        {convo.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </ScrollArea>
        </div>

        {/* Main chat window */}
        <div className="w-2/3 flex flex-col">
          <div className="p-4 border-b flex items-center space-x-4">
             <Avatar>
                <AvatarImage src={users[0].avatarUrl} alt={users[0].name} />
                <AvatarFallback>{getInitial(users[0].name)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold">{users[0].name}</p>
                <p className="text-xs text-muted-foreground">Online</p>
            </div>
          </div>

          <ScrollArea className="flex-1 p-6 space-y-4">
            {messages.map((msg, i) => (
                <div key={i} className={cn("flex items-end gap-2", msg.from === 'me' ? 'justify-end' : 'justify-start')}>
                     {msg.from === 'other' && (
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={users[0].avatarUrl} alt={users[0].name} />
                            <AvatarFallback>{getInitial(users[0].name)}</AvatarFallback>
                        </Avatar>
                     )}
                     <div className={cn("max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2", msg.from === 'me' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                        <p>{msg.text}</p>
                        <p className={cn("text-xs mt-1", msg.from === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground')}>{msg.time}</p>
                     </div>
                </div>
            ))}
          </ScrollArea>

          <div className="p-4 border-t">
            <div className="relative">
              <Input placeholder="Type a message..." className="pr-24" />
              <div className="absolute inset-y-0 right-2 flex items-center">
                <Button variant="ghost" size="icon">
                  <Paperclip className="h-5 w-5 text-muted-foreground" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Send className="h-5 w-5 text-accent" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
