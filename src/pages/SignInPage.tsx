import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { TreePine } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

export function SignInPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<'climber' | 'owner'>('climber')
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (name && email) {
      signIn(name, email, role)
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TreePine className="w-10 h-10 text-primary-600" />
            <span className="text-2xl font-bold text-slate-900">ClimberConnect</span>
          </div>
          <p className="text-slate-600">Connect climbers with tree service owners</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="john@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              I am a...
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('climber')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  role === 'climber'
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="font-medium text-slate-900">Climber</div>
                <div className="text-xs text-slate-600 mt-1">Looking for work</div>
              </button>

              <button
                type="button"
                onClick={() => setRole('owner')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  role === 'owner'
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="font-medium text-slate-900">Owner</div>
                <div className="text-xs text-slate-600 mt-1">Hiring climbers</div>
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full py-3">
            Get Started
          </Button>
        </form>

        <p className="text-xs text-slate-500 text-center mt-6">
          Demo app - data stored locally in your browser
        </p>
      </Card>
    </div>
  )
}
