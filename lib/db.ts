// Mock database with in-memory storage
// In production, this would be connected to a real database

export interface User {
  id: string
  email: string
  name: string
  photo?: string
  course: "UG" | "PG"
  year: "1st" | "2nd" | "3rd" | "4th" | "5th"
  branch: string
  interests: string[]
  bio: string
  personality: string
  badges: string[]
  followers: string[]
  following: string[]
  createdAt: Date
}

export interface Post {
  id: string
  userId: string
  content: string
  image?: string
  clubId?: string
  likes: string[]
  comments: Array<{ userId: string; text: string; createdAt: Date }>
  createdAt: Date
}

export interface Event {
  id: string
  title: string
  description: string
  date: Date
  location: string
  attendees: string[]
  registerLink?: string
  needsOnSpotRegistration?: boolean
}

export interface Club {
  id: string
  name: string
  description: string
  focus_areas?: string[]
  major_events?: string[]
  email?: string
  website?: string
  contact_email?: string
  contacts?: Array<{ name: string; phone: string }>
  facebook?: string
  links?: { facebook?: string; github?: string; youtube?: string }
  members: string[]
  image?: string
  createdAt: Date
}

export interface Location {
  name: string
  description: string
  googleMapsLink: string
}

// Database store
const users: Map<string, User> = new Map()
const posts: Map<string, Post> = new Map()
const events: Map<string, Event> = new Map()
const clubs: Map<string, Club> = new Map()

// Initialize with sample data
export function initializeDatabase() {
  // Sample users - Added more demo accounts including 'suraj' and others for testing
  const sampleUsers: User[] = [
    {
      id: "1",
      email: "suraj@students.iiests.ac.in",
      name: "Suraj Kumar",
      photo: "/male-student-profile.png",
      course: "UG",
      year: "3rd",
      branch: "CST",
      interests: ["Web Development", "Startups", "Volleyball"],
      bio: "CS enthusiast building the future",
      personality: "Curious, collaborative, loves exploring new tech and meeting innovative people on campus",
      badges: ["Treasure Hunt Champion", "Tech Event Winner"],
      followers: ["2", "3", "5"],
      following: ["3", "6"],
      createdAt: new Date(),
    },
    {
      id: "2",
      email: "priya@students.iiests.ac.in",
      name: "Priya Patel",
      photo: "/female-student-profile.png",
      course: "UG",
      year: "2nd",
      branch: "ETCE",
      interests: ["Circuit Design", "Photography", "Music"],
      bio: "Electronics lover and aspiring photographer",
      personality: "Creative, friendly, passionate about electronics and visual storytelling",
      badges: [],
      followers: ["1"],
      following: ["1", "7"],
      createdAt: new Date(),
    },
    {
      id: "3",
      email: "aman@students.iiests.ac.in",
      name: "Aman Kumar",
      photo: "/male-student-profile.png",
      course: "UG",
      year: "4th",
      branch: "ME",
      interests: ["Robotics", "Design", "Sports"],
      bio: "Mechanical engineer with a passion for robotics",
      personality: "Practical, driven, loves hands-on projects and team sports",
      badges: ["Robowars 25 Winner", "Capture the Flag Winner"],
      followers: ["1", "6"],
      following: ["1"],
      createdAt: new Date(),
    },
    {
      id: "4",
      email: "neha@students.iiests.ac.in",
      name: "Neha Singh",
      photo: "/female-student-profile.png",
      course: "PG",
      year: "2nd",
      branch: "Civil Engg.",
      interests: ["Sustainability", "Environment", "Research"],
      bio: "Building sustainable infrastructure solutions",
      personality: "Analytical, environmentally conscious, loves research and collaboration",
      badges: [],
      followers: [],
      following: [],
      createdAt: new Date(),
    },
    {
      id: "5",
      email: "vikram@students.iiests.ac.in",
      name: "Vikram Desai",
      photo: "/male-student-profile.png",
      course: "UG",
      year: "1st",
      branch: "IT",
      interests: ["Gaming", "AI/ML", "Coding"],
      bio: "Freshman exploring AI and machine learning",
      personality: "Enthusiastic, quick learner, loves gaming and tech challenges",
      badges: [],
      followers: ["1"],
      following: [],
      createdAt: new Date(),
    },
    {
      id: "6",
      email: "anjali@students.iiests.ac.in",
      name: "Anjali Gupta",
      photo: "/female-student-profile.png",
      course: "UG",
      year: "3rd",
      branch: "Aerospace Engg.",
      interests: ["Drones", "Innovation", "Mentoring"],
      bio: "Aerospace enthusiast mentoring juniors",
      personality: "Leader, mentor, passionate about drones and innovation",
      badges: ["Innovation Challenge Winner"],
      followers: ["1", "3"],
      following: [],
      createdAt: new Date(),
    },
    {
      id: "7",
      email: "arjun@students.iiests.ac.in",
      name: "Arjun Verma",
      photo: "/male-student-profile.png",
      course: "UG",
      year: "2nd",
      branch: "CST",
      interests: ["Mobile Development", "AI", "Open Source"],
      bio: "Passionate about building mobile apps",
      personality: "Energetic, collaborative, loves hackathons and coding competitions",
      badges: ["Hackathon Winner"],
      followers: ["2"],
      following: [],
      createdAt: new Date(),
    },
    {
      id: "8",
      email: "divya@students.iiests.ac.in",
      name: "Divya Sharma",
      photo: "/female-student-profile.png",
      course: "UG",
      year: "4th",
      branch: "ETCE",
      interests: ["Signal Processing", "IoT", "Research"],
      bio: "IoT enthusiast and researcher",
      personality: "Thoughtful, detail-oriented, loves learning and mentoring others",
      badges: ["Research Paper Published"],
      followers: [],
      following: [],
      createdAt: new Date(),
    },
    {
      id: "9",
      email: "rohan@students.iiests.ac.in",
      name: "Rohan Pandey",
      photo: "/male-student-profile.png",
      course: "UG",
      year: "1st",
      branch: "ME",
      interests: ["CAD Design", "Prototyping", "Sports"],
      bio: "Mechanical design enthusiast",
      personality: "Practical, creative, enjoys hands-on work and teamwork",
      badges: [],
      followers: [],
      following: [],
      createdAt: new Date(),
    },
    {
      id: "10",
      email: "shreya@students.iiests.ac.in",
      name: "Shreya Mishra",
      photo: "/female-student-profile.png",
      course: "PG",
      year: "1st",
      branch: "CSE / CST",
      interests: ["Machine Learning", "Data Science", "Research"],
      bio: "Data science researcher",
      personality: "Analytical, curious, passionate about research and innovation",
      badges: ["Best Paper Award"],
      followers: [],
      following: [],
      createdAt: new Date(),
    },
  ]

  // Sample clubs
  const sampleClubs: Club[] = [
    {
      id: "c1",
      name: "Robodarshan - The Robotics Society",
      description:
        "Active robotics society promoting scientific temper and automation. Founded in 2009, officially under Centre for Creative Expressions since 2011.",
      focus_areas: ["Swarm Robotics", "Tree Climbing Robots", "Quadcopters", "Humanoid Open-Source"],
      members: ["3", "6"],
      image: "/robotics-club.jpg",
      createdAt: new Date(),
    },
    {
      id: "c2",
      name: "Les Thespians - The Dramatics Society",
      description:
        "Theatre society producing stage and street plays. Hosts annual drama festival Anuranon featuring professional and college groups.",
      major_events: ["Anuranon - annual drama festival"],
      members: [],
      image: "/drama-club.jpg",
      createdAt: new Date(),
    },
    {
      id: "c3",
      name: "Catharsis - The Photography Society",
      description:
        "Photography club formed originally as BECPhoS in 1971, revived as Catharsis in 2009. Promotes art photography, creativity and visual storytelling.",
      email: "catharsis.besus@gmail.com",
      members: ["2"],
      image: "/photography-club.png",
      createdAt: new Date(),
    },
    {
      id: "c4",
      name: "Euphony - The Music Club",
      description: "Music society encouraging student musicians with jam pad, performances and talent building.",
      members: [],
      image: "/music-club.jpg",
      createdAt: new Date(),
    },
    {
      id: "c5",
      name: "LitSoc - The Society of Literature",
      description:
        "Literary society for writing, creativity and expression. Publishes e-magazines and organizes events.",
      contact_email: "litsociiests@gmail.com",
      members: [],
      image: "/literature-club.jpg",
      createdAt: new Date(),
    },
    {
      id: "c6",
      name: "Quizmaniac BEings",
      description:
        "Oldest quiz club of IIEST established in 2008. Organizes quizzes and national-level events like Gyandhara.",
      major_events: ["Gyandhara - National Open Quiz Festival", "Nascent Quizzogen - Freshers' Quiz"],
      members: ["5"],
      image: "/quiz-club.jpg",
      createdAt: new Date(),
    },
    {
      id: "c7",
      name: "SCAGE - Creative Arts and Green Environment",
      description: "Society focused on creative arts, graphics, and improving campus aesthetics. Founded in 2015.",
      members: [],
      image: "/arts-club.jpg",
      createdAt: new Date(),
    },
    {
      id: "c8",
      name: "Society of Games and Sports",
      description: "Official sports society promoting football, cricket, chess, basketball, yoga and athletics.",
      members: ["1", "3"],
      image: "/sports-club.jpg",
      createdAt: new Date(),
    },
    {
      id: "c9",
      name: "Code IIEST",
      description:
        "Computer science & programming society. Focuses on coding, algorithms, ML, security and hack sessions.",
      email: "codeiiest@gmail.com",
      members: ["1", "5", "7"],
      image: "/coding-club.jpg",
      createdAt: new Date(),
    },
    {
      id: "c10",
      name: "DebSoc - The Debating Society",
      description:
        "Debate club promoting structured debating culture with rules on civility, citations, and open participation.",
      members: [],
      image: "/debate-club.jpg",
      createdAt: new Date(),
    },
    {
      id: "c11",
      name: "Reflexo Beta - The Dance Society",
      description: "Official dance club of IIEST. Hosts performances and promotes dance culture.",
      members: [],
      image: "/dance-club.jpg",
      createdAt: new Date(),
    },
  ]

  // Sample posts
  const samplePosts: Post[] = [
    {
      id: "p1",
      userId: "1",
      content: "Just finished my first web app with Next.js! Excited to connect with more developers on campus 🚀",
      image: "/code-screen.jpg",
      clubId: "c9",
      likes: ["2", "3"],
      comments: [],
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: "p2",
      userId: "3",
      content: "Robotics club meeting this Saturday at the Workshop! All are welcome.",
      clubId: "c1",
      likes: ["1", "6"],
      comments: [],
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    },
    {
      id: "p3",
      userId: "2",
      content: "Shot some amazing moments at the photography club shoot yesterday. Nature is beautiful! 📸",
      clubId: "c3",
      likes: ["1"],
      comments: [],
      createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    },
    {
      id: "p4",
      userId: "5",
      content: "Won the quiz championship with our team! Special thanks to Quizmaniac BEings for organizing it 🏆",
      clubId: "c6",
      likes: ["1", "3", "7"],
      comments: [],
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    },
    {
      id: "p5",
      userId: "1",
      content: "Music jam session at Euphony today was incredible! Anyone interested in joining our band?",
      clubId: "c4",
      likes: ["2", "6"],
      comments: [],
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
    {
      id: "p6",
      userId: "3",
      content: "Sports fest coming up next month! Register for football, cricket, and athletics now! 🏅",
      clubId: "c8",
      likes: ["1", "5"],
      comments: [],
      createdAt: new Date(Date.now() - 36 * 60 * 60 * 1000),
    },
    {
      id: "p7",
      userId: "6",
      content: "Just completed a successful drone flight test! Excited about the upcoming innovation challenge ✈️",
      clubId: "c1",
      likes: ["1", "3"],
      comments: [],
      createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
    },
  ]

  // Sample events
  const sampleEvents: Event[] = [
    {
      id: "e1",
      title: "Capture the Flag Competition",
      description: "Annual cybersecurity competition",
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      location: "Main Academic Building",
      attendees: ["1", "3"],
      needsOnSpotRegistration: true,
    },
    {
      id: "e2",
      title: "Tech Talk: AI in Industry",
      description: "Industry experts discussing AI applications",
      date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      location: "Lecture Hall Complex",
      attendees: ["5"],
      needsOnSpotRegistration: true,
    },
    {
      id: "e3",
      title: "HACKSPRINT",
      description: "Annual hackathon event - Build innovative solutions in 24 hours",
      date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
      location: "Main Auditorium",
      attendees: [],
      registerLink: "https://forms.gle/LxifNLh632jwdnxDA",
    },
    {
      id: "e4",
      title: "Eo Fool",
      description: "Fun-filled event celebrating creativity and entertainment",
      date: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000),
      location: "Sports Complex",
      attendees: [],
      registerLink:
        "https://docs.google.com/forms/d/e/1FAIpQLSdaLtZPDK9lFk-AoLnBFt0RPCLfBkkNvffQiteW12mZlhJSCA/closedform",
    },
  ]

  sampleUsers.forEach((user) => users.set(user.id, user))
  sampleClubs.forEach((club) => clubs.set(club.id, club))
  samplePosts.forEach((post) => posts.set(post.id, post))
  sampleEvents.forEach((event) => events.set(event.id, event))
}

// User methods
export const db = {
  users: {
    getAll: () => Array.from(users.values()),
    getById: (id: string) => users.get(id),
    create: (user: Omit<User, "id" | "createdAt" | "followers" | "following">) => {
      const id = Math.random().toString(36).substr(2, 9)
      const newUser: User = { ...user, id, createdAt: new Date(), followers: [], following: [] }
      users.set(id, newUser)
      return newUser
    },
    update: (id: string, updates: Partial<User>) => {
      const user = users.get(id)
      if (user) {
        const updated = { ...user, ...updates }
        users.set(id, updated)
        return updated
      }
      return null
    },
    follow: (followerId: string, followingId: string) => {
      const follower = users.get(followerId)
      const following = users.get(followingId)

      if (follower && following) {
        if (!follower.following.includes(followingId)) {
          follower.following.push(followingId)
        }
        if (!following.followers.includes(followerId)) {
          following.followers.push(followerId)
        }
        users.set(followerId, follower)
        users.set(followingId, following)
        return true
      }
      return false
    },
    unfollow: (followerId: string, followingId: string) => {
      const follower = users.get(followerId)
      const following = users.get(followingId)

      if (follower && following) {
        follower.following = follower.following.filter((id) => id !== followingId)
        following.followers = following.followers.filter((id) => id !== followerId)
        users.set(followerId, follower)
        users.set(followingId, following)
        return true
      }
      return false
    },
    isFollowing: (followerId: string, followingId: string) => {
      const follower = users.get(followerId)
      return follower?.following.includes(followingId) ?? false
    },
  },
  posts: {
    getAll: () => Array.from(posts.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
    getById: (id: string) => posts.get(id),
    getByClubId: (clubId: string) =>
      Array.from(posts.values())
        .filter((post) => post.clubId === clubId)
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
    create: (post: Omit<Post, "id" | "createdAt" | "likes" | "comments">) => {
      const id = Math.random().toString(36).substr(2, 9)
      const newPost: Post = { ...post, id, createdAt: new Date(), likes: [], comments: [] }
      posts.set(id, newPost)
      return newPost
    },
  },
  events: {
    getAll: () => Array.from(events.values()),
    getById: (id: string) => events.get(id),
  },
  clubs: {
    getAll: () => Array.from(clubs.values()),
    getById: (id: string) => clubs.get(id),
    join: (userId: string, clubId: string) => {
      const club = clubs.get(clubId)
      if (club && !club.members.includes(userId)) {
        club.members.push(userId)
        clubs.set(clubId, club)
        return true
      }
      return false
    },
    leave: (userId: string, clubId: string) => {
      const club = clubs.get(clubId)
      if (club) {
        club.members = club.members.filter((id) => id !== userId)
        clubs.set(clubId, club)
        return true
      }
      return false
    },
    isMember: (userId: string, clubId: string) => {
      const club = clubs.get(clubId)
      return club?.members.includes(userId) ?? false
    },
  },
}
