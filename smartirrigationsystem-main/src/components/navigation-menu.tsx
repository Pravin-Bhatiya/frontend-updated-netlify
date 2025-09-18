import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/contexts/auth-context"
import { 
  Menu, 
  User, 
  Settings, 
  LogIn, 
  LogOut, 
  UserPlus,
  MapPin,
  Phone,
  UserCheck
} from "lucide-react"

interface UserProfile {
  name: string
  place: string
  nickname: string
  mobile: string
}

export function NavigationMenu() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false)
  const [profile, setProfile] = useState<UserProfile>({
    name: user?.name || "",
    place: "",
    nickname: "",
    mobile: ""
  })

  const handleLogin = () => {
    navigate('/login');
  }

  const handleRegister = () => {
    navigate('/register');
  }

  const handleLogout = () => {
    logout?.();
    setShowProfile(false);
  }

  const handleProfileUpdate = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }))
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
          <Menu className="h-4 w-4" />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px]">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Account & Settings
          </SheetTitle>
          <SheetDescription>
            Manage your farmer profile and system settings
          </SheetDescription>
        </SheetHeader>

        <div className="grid gap-6 py-6">
          {!isAuthenticated ? (
            // Login/Register Section
            <div className="space-y-4">
              <div className="flex gap-2">
                <Button onClick={handleLogin} className="flex-1">
                  <LogIn className="h-4 w-4 mr-2" />
                  Login
                </Button>
                <Button variant="outline" onClick={handleRegister} className="flex-1">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Register
                </Button>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Access your personalized farming dashboard
              </p>
            </div>
          ) : (
            // Logged In Section
            <div className="space-y-6">
              <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg">
                <UserCheck className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-medium">Welcome back!</p>
                  <p className="text-sm text-muted-foreground">
                    {user?.name || "Farmer"} • {profile.place || "Location"}
                  </p>
                </div>
              </div>

              {/* Farmer Profile Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Farmer Profile</h3>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowProfile(!showProfile)}
                  >
                    {showProfile ? "Hide" : "Edit"}
                  </Button>
                </div>

                {showProfile && (
                  <div className="space-y-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profile.name}
                        onChange={(e) => handleProfileUpdate("name", e.target.value)}
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="place">
                        <MapPin className="h-4 w-4 inline mr-1" />
                        Place/Village
                      </Label>
                      <Input
                        id="place"
                        value={profile.place}
                        onChange={(e) => handleProfileUpdate("place", e.target.value)}
                        placeholder="Enter your location"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="nickname">Nickname</Label>
                      <Input
                        id="nickname"
                        value={profile.nickname}
                        onChange={(e) => handleProfileUpdate("nickname", e.target.value)}
                        placeholder="What do people call you?"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="mobile">
                        <Phone className="h-4 w-4 inline mr-1" />
                        Mobile Number
                      </Label>
                      <Input
                        id="mobile"
                        value={profile.mobile}
                        onChange={(e) => handleProfileUpdate("mobile", e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <Button className="w-full">Save Profile</Button>
                  </div>
                )}
              </div>

              <Separator />

              {/* System Settings */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  System Settings
                </h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    Irrigation Schedule
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Alert Preferences
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Sensor Configuration
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Weather Settings
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Logout */}
              <Button 
                variant="destructive" 
                onClick={handleLogout}
                className="w-full"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}