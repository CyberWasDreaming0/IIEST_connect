import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { ArrowRight, Sparkles, Users, Map, Trophy } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="text-3xl">✨</div>
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              IIEST CONNECT
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost">Log In</Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-background to-background -z-10" />

        <div className="max-w-7xl mx-auto px-4 text-center animate-fade-in-up">
          <div className="inline-block mb-6 px-4 py-2 bg-accent/10 rounded-full border border-accent/20">
            <p className="text-sm font-semibold text-accent flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Welcome to IIEST's Community Hub
            </p>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance leading-tight">
            Find Your People.
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Explore Your Campus.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto text-balance">
            Connect with students who share your interests, explore campus locations, join amazing clubs, and build
            meaningful relationships at IIEST Shibpur.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/signup">
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 h-14 text-lg">
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/explore-campus">
              <Button
                size="lg"
                variant="outline"
                className="px-8 h-14 text-lg border-2 border-accent/30 hover:bg-accent/5 bg-transparent"
              >
                Explore Campus
              </Button>
            </Link>
          </div>

          {/* Preview Image */}
          <div className="rounded-2xl overflow-hidden border border-border bg-card p-2 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&h=600&fit=crop"
              alt="Campus Connect Preview"
              className="rounded-lg w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Join IIEST Connect?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to make the most of your college experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/50 hover:shadow-lg transition-all group">
              <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent/30 transition">
                <Users className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Find Your People</h3>
              <p className="text-muted-foreground">
                Connect with students who share your interests, passions, and academic goals. Build meaningful
                friendships and professional networks.
              </p>
            </div>

            <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/50 hover:shadow-lg transition-all group">
              <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent/30 transition">
                <Map className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Explore Campus</h3>
              <p className="text-muted-foreground">
                Discover buildings, classrooms, libraries, cafes, and hidden gems around campus. Never get lost again.
              </p>
            </div>

            <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/50 hover:shadow-lg transition-all group">
              <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent/30 transition">
                <Trophy className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Join Communities</h3>
              <p className="text-muted-foreground">
                Be part of clubs, attend events, and participate in activities. Earn badges and build your campus
                reputation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Get Started in 3 Steps</h2>
            <p className="text-lg text-muted-foreground">Simple, fast, and designed for students</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connection lines */}
            <div className="hidden md:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-accent/30 via-accent/20 to-accent/30 -z-10" />

            <div className="text-center">
              <div className="w-20 h-20 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold mb-3">Sign Up</h3>
              <p className="text-muted-foreground">
                Create your account using your college email and set up your profile with your interests and bio.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold mb-3">Connect</h3>
              <p className="text-muted-foreground">
                Browse student profiles, follow people who share your interests, and start meaningful conversations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold mb-3">Explore</h3>
              <p className="text-muted-foreground">
                Discover campus locations, join clubs, attend events, and become part of the IIEST community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-accent/5 to-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-8 rounded-2xl border border-border hover:border-accent/50 transition">
              <div className="text-5xl font-bold text-accent mb-2">10K+</div>
              <p className="text-muted-foreground">Active Students</p>
            </div>

            <div className="p-8 rounded-2xl border border-border hover:border-accent/50 transition">
              <div className="text-5xl font-bold text-accent mb-2">50+</div>
              <p className="text-muted-foreground">Clubs & Communities</p>
            </div>

            <div className="p-8 rounded-2xl border border-border hover:border-accent/50 transition">
              <div className="text-5xl font-bold text-accent mb-2">100+</div>
              <p className="text-muted-foreground">Campus Locations</p>
            </div>

            <div className="p-8 rounded-2xl border border-border hover:border-accent/50 transition">
              <div className="text-5xl font-bold text-accent mb-2">200+</div>
              <p className="text-muted-foreground">Monthly Events</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card/50 border-y border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to be part of the IIEST community?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of students who are already connecting, exploring, and growing together.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90 px-12 h-14 text-lg">
              Get Started Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-3xl">✨</span>
                <span>IIEST CONNECT</span>
              </div>
              <p className="text-muted-foreground">Connecting the IIEST community.</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/explore-campus" className="hover:text-accent transition">
                    Explore Campus
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-accent transition">
                    Find People
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-accent transition">
                    Join Clubs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Guidelines
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Feedback
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
              <p>© 2025 IIEST Connect. All rights reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-accent transition">
                  Twitter
                </a>
                <a href="#" className="hover:text-accent transition">
                  Instagram
                </a>
                <a href="#" className="hover:text-accent transition">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
