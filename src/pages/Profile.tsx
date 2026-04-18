import { useState } from "react";
import { motion } from "framer-motion";
import { User, Camera, Shield, Bell, Settings, Languages } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { toast } from "sonner";

export default function Profile() {
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john@example.com",
    bio: "Looking for meaningful connections and fun conversations.",
    age: "24",
    language: "English",
  });

  const handleSave = () => {
    toast.success("Profile updated successfully!");
  };

  return (
    <div className="mx-auto max-w-4xl py-10">
      <div className="mb-8 flex flex-col items-center gap-4 md:flex-row md:gap-8">
        <div className="relative">
          <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
            <AvatarImage src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&auto=format&fit=crop" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <Button size="icon" className="absolute bottom-0 right-0 rounded-full bg-rose-500 hover:bg-rose-600">
            <Camera className="h-4 w-4 text-white" />
          </Button>
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold">{formData.name}, {formData.age}</h2>
          <p className="text-neutral-500">Premium Member</p>
          <div className="mt-2 flex items-center gap-2 text-sm text-green-600 font-medium">
            <Shield className="h-4 w-4" />
            Verified Profile
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_250px]">
        <div className="space-y-6 rounded-3xl border bg-white p-6 shadow-sm md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Display Name</Label>
              <Input 
                id="name" 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input 
                id="age" 
                type="number" 
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              value={formData.email}
              disabled
            />
            <p className="text-xs text-neutral-400 italic">Email cannot be changed.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea 
              id="bio" 
              className="min-h-[120px]"
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              placeholder="Tell us about yourself..."
            />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Languages className="h-4 w-4" />
              Language
            </Label>
            <div className="flex gap-2">
              <span className="rounded-full bg-rose-100 px-4 py-1.5 text-sm font-medium text-rose-600">
                English (Default)
              </span>
            </div>
            <p className="text-xs text-neutral-400">SoulLink currently supports English only for better moderation.</p>
          </div>

          <Button onClick={handleSave} className="bg-rose-500 hover:bg-rose-600">
            Save Changes
          </Button>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-neutral-900 px-2">Account Settings</h3>
          {[
            { label: "Notifications", icon: Bell },
            { label: "Privacy & Safety", icon: Shield },
            { label: "Account Prefs", icon: Settings },
          ].map((item) => (
            <button
              key={item.label}
              className="flex w-full items-center justify-between rounded-xl p-3 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100"
            >
              <div className="flex items-center gap-3">
                <item.icon className="h-4 w-4 text-neutral-400" />
                {item.label}
              </div>
            </button>
          ))}
          <Button variant="ghost" className="w-full justify-start text-rose-600 hover:bg-rose-50 hover:text-rose-700">
            Deactivate Account
          </Button>
        </div>
      </div>
    </div>
  );
}