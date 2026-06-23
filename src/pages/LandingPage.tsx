import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MessageSquare, Users, Heart, Globe, ArrowRight, Star } from 'lucide-react';

export const LandingPage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600">CodeAlpha</div>
          <div className="flex items-center gap-3">
            {user ? (
              <Link to="/feed" className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">Go to Feed</Link>
            ) : (
              <>
                <Link to="/login" className="px-5 py-2.5 text-gray-700 font-medium hover:text-blue-600 transition-colors">Login</Link>
                <Link to="/register" className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Connect with the<br />
              <span className="text-blue-600">Developer Community</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Share code, discuss ideas, and grow your network with fellow developers. The social platform built by developers, for developers.
            </p>
            <div className="flex items-center justify-center gap-3">
              {user ? (
                <Link to="/feed" className="px-8 py-3.5 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                  Go to Feed <ArrowRight size={20} />
                </Link>
              ) : (
                <>
                  <Link to="/register" className="px-8 py-3.5 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors">Get Started</Link>
                  <Link to="/login" className="px-8 py-3.5 bg-gray-100 text-gray-700 rounded-lg font-semibold text-lg hover:bg-gray-200 transition-colors">Sign In</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Why CodeAlpha?</h2>
            <p className="text-gray-600">Everything you need to connect with the developer community</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MessageSquare, title: 'Share Posts', desc: 'Share code snippets, projects, and ideas with the community' },
              { icon: Heart, title: 'Engage', desc: 'Like and comment on posts to support fellow developers' },
              { icon: Users, title: 'Follow', desc: 'Follow developers whose work inspires you' },
              { icon: Globe, title: 'Discover', desc: 'Explore a feed of curated developer content' },
            ].map((f, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
                  <f.icon size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '10K+', label: 'Developers' },
              { value: '50K+', label: 'Posts' },
              { value: '100K+', label: 'Comments' },
              { value: '1M+', label: 'Likes' },
            ].map((s, i) => (
              <div key={i} className="p-4">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-1">{s.value}</div>
                <div className="text-gray-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">What Developers Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah Chen', role: 'Frontend Developer', text: 'CodeAlpha helped me find amazing collaborators for my open-source projects. The community is incredibly supportive.' },
              { name: 'Marcus Johnson', role: 'Full Stack Engineer', text: 'I post my daily learning notes here and the feedback has been invaluable. Best dev community I\'ve joined.' },
              { name: 'Aisha Patel', role: 'DevOps Engineer', text: 'The quality of discussions here is unmatched. I learn something new every day from my feed.' },
            ].map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-gray-100">
                <div className="flex items-center gap-1 mb-3">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} className="text-yellow-400" fill="currentColor" />)}
                </div>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">{t.name.charAt(0)}</div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-blue-600 rounded-2xl p-10 md:p-16 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Join the Community?</h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto text-lg">Start sharing your code, connecting with other developers, and building your professional network today.</p>
            <div className="flex items-center justify-center gap-3">
              {user ? (
                <Link to="/feed" className="px-8 py-3.5 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Go to Feed</Link>
              ) : (
                <>
                  <Link to="/register" className="px-8 py-3.5 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Get Started</Link>
                  <Link to="/login" className="px-8 py-3.5 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors border border-blue-500">Sign In</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xl font-bold text-blue-600">CodeAlpha</div>
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <span>Terms</span>
              <span>Privacy</span>
              <span>About</span>
              <span>Contact</span>
            </div>
            <div className="text-sm text-gray-500">© 2026 CodeAlpha. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
};
