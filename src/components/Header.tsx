import { Link, useNavigate } from 'react-router-dom'
import { TreePine, User, LogOut } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { Button } from './Button'

export function Header() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = () => {
    signOut()
    navigate('/')
  }

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <TreePine className="w-8 h-8 text-primary-600" />
            <span className="text-xl font-bold text-slate-900">ClimberConnect</span>
          </Link>

          <div className="flex items-center gap-4">
            {user && (
              <>
                <Link to="/profile">
                  <Button variant="secondary" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {user.name}
                  </Button>
                </Link>
                <button
                  onClick={handleSignOut}
                  className="text-slate-600 hover:text-slate-900 transition-colors"
                  title="Sign out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
