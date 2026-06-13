export interface User {
  id: string
  name: string
  role: 'climber' | 'owner'
  email: string
  phone?: string
  company?: string
  experience?: string
  certifications?: string[]
  equipment?: string[]
  location?: string
  createdAt: string
}

export interface Job {
  id: string
  ownerId: string
  ownerName: string
  title: string
  description: string
  location: string
  payRate: string
  requirements: string[]
  status: 'open' | 'filled' | 'closed'
  postedAt: string
}

export interface Message {
  id: string
  jobId: string
  senderId: string
  senderName: string
  text: string
  timestamp: string
}

const STORAGE_KEYS = {
  currentUser: 'cc_current_user',
  users: 'cc_users',
  jobs: 'cc_jobs',
  messages: 'cc_messages',
}

// Mock data for demo
const MOCK_JOBS: Job[] = [
  {
    id: '1',
    ownerId: 'owner1',
    ownerName: 'Green Tree Services',
    title: 'Experienced Climber Needed - Oak Removal',
    description: 'Large oak tree removal in residential area. Needs rigging experience.',
    location: 'Portland, OR',
    payRate: '$35-45/hr',
    requirements: ['Certified arborist', 'Rigging experience', 'Own equipment'],
    status: 'open',
    postedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: '2',
    ownerId: 'owner2',
    ownerName: 'TreeCare Pro',
    title: 'Trimming Crew Member',
    description: 'Commercial property trimming work. Steady hours, multiple properties.',
    location: 'Seattle, WA',
    payRate: '$30-38/hr',
    requirements: ['Basic climbing cert', 'Reliable transportation'],
    status: 'open',
    postedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '3',
    ownerId: 'owner1',
    ownerName: 'Green Tree Services',
    title: 'Emergency Storm Cleanup',
    description: 'Storm damage cleanup needed ASAP. Multiple trees down.',
    location: 'Tacoma, WA',
    payRate: '$40-50/hr',
    requirements: ['Immediate availability', 'Chainsaw certified'],
    status: 'open',
    postedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
]

export const storage = {
  // Current user
  getCurrentUser(): User | null {
    const data = localStorage.getItem(STORAGE_KEYS.currentUser)
    return data ? JSON.parse(data) : null
  },

  setCurrentUser(user: User | null) {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEYS.currentUser)
    }
  },

  // Users
  getUsers(): User[] {
    const data = localStorage.getItem(STORAGE_KEYS.users)
    return data ? JSON.parse(data) : []
  },

  addUser(user: User) {
    const users = this.getUsers()
    users.push(user)
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users))
  },

  updateUser(userId: string, updates: Partial<User>) {
    const users = this.getUsers()
    const index = users.findIndex(u => u.id === userId)
    if (index !== -1) {
      users[index] = { ...users[index], ...updates }
      localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users))
    }
  },

  // Jobs
  getJobs(): Job[] {
    const data = localStorage.getItem(STORAGE_KEYS.jobs)
    if (!data) {
      // Initialize with mock data
      localStorage.setItem(STORAGE_KEYS.jobs, JSON.stringify(MOCK_JOBS))
      return MOCK_JOBS
    }
    return JSON.parse(data)
  },

  addJob(job: Job) {
    const jobs = this.getJobs()
    jobs.unshift(job) // Add to beginning
    localStorage.setItem(STORAGE_KEYS.jobs, JSON.stringify(jobs))
  },

  updateJob(jobId: string, updates: Partial<Job>) {
    const jobs = this.getJobs()
    const index = jobs.findIndex(j => j.id === jobId)
    if (index !== -1) {
      jobs[index] = { ...jobs[index], ...updates }
      localStorage.setItem(STORAGE_KEYS.jobs, JSON.stringify(jobs))
    }
  },

  deleteJob(jobId: string) {
    const jobs = this.getJobs().filter(j => j.id !== jobId)
    localStorage.setItem(STORAGE_KEYS.jobs, JSON.stringify(jobs))
  },

  // Messages
  getMessages(jobId?: string): Message[] {
    const data = localStorage.getItem(STORAGE_KEYS.messages)
    const messages = data ? JSON.parse(data) : []
    return jobId ? messages.filter((m: Message) => m.jobId === jobId) : messages
  },

  addMessage(message: Message) {
    const messages = this.getMessages()
    messages.push(message)
    localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages))
  },

  // Utility
  clearAll() {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key))
  },
}
