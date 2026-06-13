import { useState, useEffect, FormEvent } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { MapPin, DollarSign, Clock, Send, CheckCircle } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { storage, Job, Message } from '../lib/storage'
import { Header } from '../components/Header'
import { Card } from '../components/Card'
import { Button } from '../components/Button'

export function JobDetailPage() {
  const { jobId } = useParams<{ jobId: string }>()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [job, setJob] = useState<Job | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')

  useEffect(() => {
    if (!jobId) return
    const jobs = storage.getJobs()
    const foundJob = jobs.find(j => j.id === jobId)
    setJob(foundJob || null)
    setMessages(storage.getMessages(jobId))
  }, [jobId])

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !user || !job) return

    const message: Message = {
      id: crypto.randomUUID(),
      jobId: job.id,
      senderId: user.id,
      senderName: user.name,
      text: newMessage,
      timestamp: new Date().toISOString(),
    }

    storage.addMessage(message)
    setMessages([...messages, message])
    setNewMessage('')
  }

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString([], {
      month: 'short',
      day: 'numeric',
    })
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Card>
            <p className="text-center text-slate-600 py-8">Job not found</p>
            <div className="text-center">
              <Button onClick={() => navigate('/dashboard')}>
                Back to Dashboard
              </Button>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  const isOwner = user?.id === job.ownerId

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Button
          variant="secondary"
          onClick={() => navigate('/dashboard')}
          className="mb-4"
        >
          ← Back
        </Button>

        <Card className="mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                {job.title}
              </h1>
              <p className="text-lg text-slate-700">{job.ownerName}</p>
            </div>
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${
              job.status === 'open'
                ? 'bg-green-100 text-green-700'
                : job.status === 'filled'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-slate-100 text-slate-700'
            }`}>
              {job.status}
            </span>
          </div>

          <p className="text-slate-700 mb-6">{job.description}</p>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center gap-2 text-slate-700">
              <MapPin className="w-5 h-5 text-slate-400" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <DollarSign className="w-5 h-5 text-slate-400" />
              <span>{job.payRate}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Clock className="w-5 h-5 text-slate-400" />
              <span>Posted {formatDate(job.postedAt)}</span>
            </div>
          </div>

          {job.requirements.length > 0 && (
            <div>
              <h3 className="font-semibold text-slate-900 mb-3">Requirements</h3>
              <ul className="space-y-2">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {isOwner && (
            <div className="mt-6 pt-6 border-t border-slate-200">
              <Button
                variant="secondary"
                onClick={() => {
                  if (confirm('Are you sure you want to delete this job?')) {
                    storage.deleteJob(job.id)
                    navigate('/dashboard')
                  }
                }}
              >
                Delete Job
              </Button>
            </div>
          )}
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Messages</h2>

          {messages.length === 0 ? (
            <p className="text-slate-600 text-center py-8">
              No messages yet. Start the conversation!
            </p>
          ) : (
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-md ${
                    msg.senderId === user?.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-slate-100 text-slate-900'
                  } rounded-lg px-4 py-2`}>
                    <div className="text-xs opacity-75 mb-1">
                      {msg.senderName} · {formatTime(msg.timestamp)}
                    </div>
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Type your message..."
            />
            <Button type="submit" className="flex items-center gap-2">
              <Send className="w-4 h-4" />
              Send
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
