import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Landing() {
  const { user } = useAuth()

  return (
    <main className="max-w-6xl mx-auto px-5 py-16 md:py-24">
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-display text-sage font-semibold text-sm tracking-wide uppercase mb-4">
            Launching on Monad Testnet
          </p>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold leading-tight mb-6">
            The On-Chain Home for Creative Talent
          </h1>
          <p className="text-lg text-charcoal/65 mb-8 max-w-md">
            Showcase your portfolio, build your creative reputation, and get hired
            by clients worldwide. ARTCADE combines beautiful portfolios with
            Monad-powered trust.
          </p>
          <div className="flex flex-wrap gap-4">
            {user ? (
              <Link to="/dashboard" className="btn-primary">Go to Dashboard</Link>
            ) : (
              <Link to="/signup" className="btn-primary">Become an Early Artist</Link>
            )}
            <button className="btn-secondary" disabled title="Coming soon">
              Explore ARTCADE
            </button>
          </div>
        </div>

        <div className="card p-8 aspect-square flex items-center justify-center">
          <p className="text-charcoal/30 font-display text-sm text-center">
            Portfolio showcase preview
            <br />
            coming in the next build phase
          </p>
        </div>
      </section>
    </main>
  )
}
