"use client"

import type React from "react"
import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"
import { db } from "@/lib/db"
import { auth as authLib } from "@/lib/auth"
import { ChevronLeft, Upload } from "lucide-react"

const ghibliMessages = [
  "✨ Welcome to your new adventure!",
  "🌸 Every journey begins with a single step.",
  "🌙 Follow your heart, it will lead you home.",
  "🎭 Life is a journey, not a destination.",
  "🌲 In the real world, there are both light and darkness. But regardless, we must persevere.",
  "💫 Always believe something wonderful is about to happen.",
]

export default function SignupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const ghibliMessage = ghibliMessages[Math.floor(Math.random() * ghibliMessages.length)]

  const handleEmailSignup = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!authLib.validateEmail(email)) {
      setError("Please use your college email ending with @students.iiests.ac.in")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    setStep(2)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
          >
            IIEST CONNECT
          </Link>
          <ThemeToggle />
        </div>
      </nav>

      <div className="min-h-[calc(100vh-73px)] flex items-center justify-center p-4">
        <Card className="w-full max-w-md border border-border">
          <div className="p-8">
            {/* Ghibli Message */}
            <div className="mb-6 p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <p className="text-sm text-accent font-semibold text-center">{ghibliMessage}</p>
            </div>

            {step === 1 ? (
              <>
                <h2 className="text-3xl font-bold mb-2">Create Your Account</h2>
                <p className="text-muted-foreground mb-6">Join the IIEST community</p>

                <form onSubmit={handleEmailSignup} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">College Email</label>
                    <Input
                      type="email"
                      placeholder="your.name@students.iiests.ac.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-11"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Password</label>
                    <Input
                      type="password"
                      placeholder="Enter password (min 6 characters)"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-11"
                    />
                  </div>

                  {error && <p className="text-sm text-destructive">{error}</p>}

                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90 h-11 text-base">
                    Continue
                  </Button>
                </form>

                <div className="mt-4 text-center text-sm">
                  Already have an account?{" "}
                  <Link href="/login" className="text-accent hover:underline font-semibold">
                    Log in
                  </Link>
                </div>
              </>
            ) : (
              <OnboardingForm email={email} />
            )}
          </div>
        </Card>
      </div>
    </main>
  )
}

function OnboardingForm({ email }: { email: string }) {
  const router = useRouter()
  const [subStep, setSubStep] = useState(1)
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formData, setFormData] = useState({
    name: "",
    course: "UG" as "UG" | "PG",
    year: "1st",
    branch: "",
    interests: [] as string[],
    bio: "",
    personality: "",
  })

  const departments = [
    "Aerospace Engineering and Applied Mechanics",
    "Architecture and Planning",
    "Civil Engineering",
    "Computer Science and Technology",
    "Electrical Engineering",
    "Electronics and Telecommunication Engineering",
    "Information Technology",
    "Mechanical Engineering",
    "Metallurgy and Materials Engineering",
    "Mining Engineering",
  ]

  const availableInterests = [
    "Web Development",
    "Machine Learning",
    "Robotics",
    "Design",
    "Sports",
    "Music",
    "Photography",
    "Startups",
    "Gaming",
    "Research",
    "Sustainability",
    "Mentoring",
    "Innovation",
  ]

  const ghibliMessages = [
    "✨ Welcome to your new adventure!",
    "🌸 Every journey begins with a single step.",
    "🌙 Follow your heart, it will lead you home.",
    "🎭 Life is a journey, not a destination.",
    "🌲 In the real world, there are both light and darkness.",
    "💫 Always believe something wonderful is about to happen.",
  ]
  const ghibliMessage = ghibliMessages[subStep - 1] || ghibliMessages[0]

  const handleNext = () => {
    if (subStep < 5) setSubStep(subStep + 1)
  }

  const handleBack = () => {
    if (subStep > 1) setSubStep(subStep - 1)
  }

  const handleProfilePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async () => {
    const user = db.users.create({
      email,
      name: formData.name,
      course: formData.course,
      year: formData.year,
      branch: formData.branch,
      interests: formData.interests,
      bio: formData.bio,
      personality: formData.personality,
      photo: profilePhoto,
      badges: [],
    })

    authLib.setCurrentUser(user)
    router.push("/home")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Complete Your Profile</h2>
        <p className="text-muted-foreground mt-1">Step {subStep} of 5</p>
      </div>

      {/* Progress Bar */}
      <div className="flex gap-1 mb-6">
        {[1, 2, 3, 4, 5].map((s) => (
          <div
            key={s}
            className={`h-2 flex-1 rounded-full transition-all ${s <= subStep ? "bg-accent" : "bg-muted"}`}
          />
        ))}
      </div>

      {/* Ghibli Message */}
      <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
        <p className="text-xs text-accent font-semibold text-center">{ghibliMessage}</p>
      </div>

      {/* Step Content */}
      {subStep === 1 && (
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium mb-2 block">Full Name</span>
            <Input
              placeholder="Your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="h-11"
            />
          </label>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 h-11 bg-transparent" disabled>
              Back
            </Button>
            <Button onClick={handleNext} className="flex-1 bg-accent h-11" disabled={!formData.name}>
              Next
            </Button>
          </div>
        </div>
      )}

      {subStep === 2 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-3">Upload Profile Photo</label>
            <div className="mb-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleProfilePhotoChange}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-accent/30 rounded-lg p-6 hover:border-accent/60 transition text-center"
              >
                {profilePhoto ? (
                  <div className="flex flex-col items-center">
                    <img
                      src={profilePhoto || "/placeholder.svg"}
                      alt="Profile"
                      className="w-20 h-20 rounded-full mb-2 object-cover"
                    />
                    <p className="text-sm text-accent">Change Photo</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <Upload className="w-8 h-8 text-accent mb-2" />
                    <p className="text-sm font-medium">Click to upload photo</p>
                    <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB</p>
                  </div>
                )}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Course Type</label>
            <div className="grid grid-cols-2 gap-2">
              {["UG", "PG"].map((type) => (
                <button
                  key={type}
                  onClick={() => setFormData({ ...formData, course: type as "UG" | "PG" })}
                  className={`p-3 rounded border transition h-11 font-medium ${
                    formData.course === type
                      ? "bg-accent text-accent-foreground border-accent"
                      : "border-border hover:border-accent"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Year</label>
            <select
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              className="w-full p-3 rounded border border-border bg-background h-11"
            >
              {["1st", "2nd", "3rd", "4th", "5th"].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 h-11 bg-transparent" onClick={handleBack}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button onClick={handleNext} className="flex-1 bg-accent h-11">
              Next
            </Button>
          </div>
        </div>
      )}

      {subStep === 3 && (
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium mb-2 block">Branch / Discipline</span>
            <select
              value={formData.branch}
              onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
              className="w-full p-3 rounded border border-border bg-background h-11"
            >
              <option value="">Select your branch</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </label>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 h-11 bg-transparent" onClick={handleBack}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button onClick={handleNext} className="flex-1 bg-accent h-11" disabled={!formData.branch}>
              Next
            </Button>
          </div>
        </div>
      )}

      {subStep === 4 && (
        <div className="space-y-4">
          <label className="block text-sm font-medium">Select up to 5 Interests</label>
          <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
            {availableInterests.map((interest) => (
              <button
                key={interest}
                onClick={() => {
                  if (formData.interests.includes(interest)) {
                    setFormData({
                      ...formData,
                      interests: formData.interests.filter((i) => i !== interest),
                    })
                  } else if (formData.interests.length < 5) {
                    setFormData({
                      ...formData,
                      interests: [...formData.interests, interest],
                    })
                  }
                }}
                className={`p-3 rounded text-sm transition font-medium ${
                  formData.interests.includes(interest)
                    ? "bg-accent text-accent-foreground"
                    : "border border-border hover:border-accent"
                }`}
              >
                {interest}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 h-11 bg-transparent" onClick={handleBack}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button onClick={handleNext} className="flex-1 bg-accent h-11" disabled={formData.interests.length === 0}>
              Next
            </Button>
          </div>
        </div>
      )}

      {subStep === 5 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Short Bio</label>
            <Input
              placeholder="E.g., Web developer and tech enthusiast"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="h-11"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tell Us About Yourself</label>
            <textarea
              placeholder="Share about yourself, your interests, and what you're looking for in the community"
              value={formData.personality}
              onChange={(e) => setFormData({ ...formData, personality: e.target.value })}
              className="w-full p-3 rounded border border-border bg-background text-sm min-h-24 resize-none"
            />
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 h-11 bg-transparent" onClick={handleBack}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button onClick={handleSubmit} className="flex-1 bg-accent h-11" disabled={!formData.bio}>
              Create Account
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
