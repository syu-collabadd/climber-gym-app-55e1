import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, DollarSign, Clock, Plus } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { storage, Job } from '../lib/storage'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Header } from '../components/Header'

export function DashboardPage() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState<Job[]>([])

  useEffect(() => {
    const allJobs = storage.getJobs()
    if (user?.role === 'owner') {
      setJobs(allJobs.filter(j => j.ownerId === user.id))
    } else {
      setJobs(allJobs.filter(j => j.status === 'open'))
    }
  }, [user])

  const formatTimeAgo = (date: string) => {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000)
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              {user?.role === 'owner' ? 'My Job Postings' : 'Available Jobs'}
            </h1>
            <p className="text-slate-600 mt-1">
              {user?.role === 'owner'
                ? 'Manage your job listings and find climbers'
                : 'Browse opportunities and connect with tree service owners'}
            </p>
          </div>

          {user?.role === 'owner' && (
            <Link to="/post-job">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Post Job
              </Button>
            </Link>
          )}
        </div>

        {jobs.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <p className="text-slate-600 mb-4">
                {user?.role === 'owner'
                  ? "You haven't posted any jobs yet"
                  : 'No jobs available right now'}
              </p>
              {user?.role === 'owner' && (
                <Link to="/post-job">
                  <Button>Post Your First Job</Button>
                </Link>
              )}
            </div>
          </Card>
        ) : (
          <div className="grid gap-4">
            {jobs.map(job => (
              <Link key={job.id} to={`/jobs/${job.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-slate-900">
                          {job.title}
                        </h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          job.status === 'open'
                            ? 'bg-green-100 text-green-700'
                            : job.status === 'filled'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {job.status}
                        </span>
                      </div>

                      <p className="text-slate-600 mb-3">{job.description}</p>

                      <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {job.payRate}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {formatTimeAgo(job.postedAt)}
                        </div>
                      </div>

                      {job.requirements.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {job.requirements.slice(0, 3).map((req, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 text-xs bg-primary-50 text-primary-700 rounded"
                            >
                              {req}
                            </span>
                          ))}
                          {job.requirements.length > 3 && (
                            <span className="px-2 py-1 text-xs text-slate-500">
                              +{job.requirements.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {user?.role !== 'owner' && (
                      <div className="ml-4 text-right">
                        <div className="text-sm font-medium text-slate-600">
                          {job.ownerName}
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
