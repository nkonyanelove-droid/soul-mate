import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Search, MoreVertical, Phone, Video } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { ScrollArea } from "../components/ui/scroll-area";

const MOCK_CHATS = [
  {
    id: "1",
    name: "Sarah",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/56211762-2f07-4f05-bf82-ad72d2b9bd9d/profile-female-1-c95c763b-1775558352783.webp",
    lastMessage: "Hey! How was your day?",
    time: "2m ago",
    online: true,
  },
  {
    id: "2",
    name: "Alex",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/56211762-2f07-4f05-bf82-ad72d2b9bd9d/profile-male-1-a3174c33-1775558353097.webp",
    lastMessage: "That sounds like a great plan!",
    time: "1h ago",
    online: false,
  },
];

export default function Messages() {
  const [selectedChat, setSelectedChat] = useState(MOCK_CHATS[0]);
  const [message, setMessage] = useState("");

  return (
    <div className="flex h-[calc(100vh-160px)] gap-4 overflow-hidden md:h-[calc(100vh-100px)]">
      {/* Sidebar */}
      <div className="hidden w-full max-w-[320px] flex-col rounded-2xl border bg-white md:flex">
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <Input placeholder="Search chats..." className="pl-9" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="space-y-1 p-2">
            {MOCK_CHATS.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-neutral-50 ${
                  selectedChat.id === chat.id ? "bg-rose-50" : ""
                }`}
              >
                <div className="relative">
                  <Avatar>
                    <AvatarImage src={chat.image} />
                    <AvatarFallback>{chat.name[0]}</AvatarFallback>
                  </Avatar>
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                  )}
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-neutral-900">{chat.name}</span>
                    <span className="text-[10px] text-neutral-400">{chat.time}</span>
                  </div>
                  <p className="truncate text-xs text-neutral-500">{chat.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Chat */}
      <div className="flex flex-1 flex-col rounded-2xl border bg-white overflow-hidden">
        <div className="flex items-center justify-between border-b p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={selectedChat.image} />
              <AvatarFallback>{selectedChat.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-neutral-900">{selectedChat.name}</h3>
              <p className="text-[10px] text-green-500 font-medium">Online</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-neutral-400">
              <Phone className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-neutral-400">
              <Video className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-neutral-400">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-6">
            <div className="flex justify-center">
              <span className="rounded-full bg-neutral-100 px-3 py-1 text-[10px] text-neutral-500">
                Today, 10:24 AM
              </span>
            </div>
            
            {/* Mock messages */}
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={selectedChat.image} />
              </Avatar>
              <div className="max-w-[70%] space-y-1">
                <div className="rounded-2xl bg-neutral-100 p-3 text-sm text-neutral-900">
                  Hey! I saw your profile and loved your travel photos. Where was that beach shot taken?
                </div>
                <span className="text-[10px] text-neutral-400">10:25 AM</span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <div className="max-w-[70%] space-y-1 text-right">
                <div className="rounded-2xl bg-rose-500 p-3 text-sm text-white">
                  Thanks! That was in Bali last summer. Truly amazing place!
                </div>
                <span className="text-[10px] text-neutral-400">10:28 AM</span>
              </div>
            </div>
          </div>
        </ScrollArea>

        <div className="border-t p-4">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              setMessage("");
            }}
            className="flex items-center gap-3"
          >
            <Input 
              placeholder="Type a message..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1"
            />
            <Button size="icon" className="bg-rose-500 hover:bg-rose-600">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}