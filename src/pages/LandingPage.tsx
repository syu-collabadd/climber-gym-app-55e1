import { TreePine, Users, MessageCircle, CheckCircle } from 'lucide-react'

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TreePine className="w-8 h-8 text-primary-600" />
              <span className="text-xl font-bold text-slate-900">ClimberConnect</span>
            </div>
            <a href="/signin">
              <button className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors">
                Sign In
              </button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
            Connect Climbers with Tree Service Owners
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            The platform that brings contract climbers and tree service companies together for seamless hiring and job management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/signin">
              <button className="px-8 py-3 text-lg font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors">
                Get Started
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Everything You Need to Connect and Hire
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-slate-200">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Detailed Profiles
              </h3>
              <p className="text-slate-600">
                Climbers showcase experience and certifications. Owners highlight company info and job requirements.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-slate-200">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Job Board
              </h3>
              <p className="text-slate-600">
                Post jobs with location, pay, and requirements. Climbers browse and apply to opportunities that fit.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-slate-200">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Direct Messaging
              </h3>
              <p className="text-slate-600">
                Communicate directly about job details, schedules, and logistics through our built-in chat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join ClimberConnect today and streamline your hiring process.
          </p>
          <a href="/signin">
            <button className="px-8 py-3 text-lg font-medium text-primary-600 bg-white rounded-lg hover:bg-slate-50 transition-colors">
              Create Your Account
            </button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TreePine className="w-6 h-6 text-primary-400" />
            <span className="text-lg font-semibold text-white">ClimberConnect</span>
          </div>
          <p className="text-sm">
            © 2026 ClimberConnect. Connecting climbers and tree service owners.
          </p>
        </div>
      </footer>
    </div>
  )
}
