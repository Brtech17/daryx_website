import Link from 'next/link';

export default function Products() {
  return (
    <div className="min-h-screen bg-dark-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white-text mb-4">
            Our Products
          </h1>
          <p className="text-xl text-light-text max-w-3xl mx-auto">
            Revolutionary technology solutions for emotional intelligence and cross-species bonding
          </p>
        </div>

        {/* PawsomeBond */}
        <section id="pawsomebond" className="mb-20">
          <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-cyan-primary">
            <div className="flex items-start gap-4 mb-6">
              <span className="text-6xl">🐕</span>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-3xl font-bold text-white-text">PawsomeBond</h2>
                  <span className="bg-green-success text-white-text text-sm px-3 py-1 rounded-full font-semibold">
                    PROTOTYPE READY
                  </span>
                </div>
                <p className="text-xl text-cyan-primary font-semibold mb-4">
                  The world&apos;s first cross-species emotional technology
                </p>
                <p className="text-light-text text-lg mb-6">
                  Bi-directional nervous system syncing between humans and dogs. Detects when one party&apos;s stress 
                  affects another and provides coordinated therapeutic interventions.
                </p>
                <div className="bg-dark-bg rounded-lg p-6 mb-6">
                  <h3 className="text-xl font-bold text-white-text mb-4">Key Features:</h3>
                  <ul className="space-y-3 text-light-text">
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-primary mt-1">•</span>
                      <span>Real-time emotional detection</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-primary mt-1">•</span>
                      <span>PEMF & red light therapy</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-primary mt-1">•</span>
                      <span>Bone conduction audio</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-primary mt-1">•</span>
                      <span>Therapeutic vest</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-cyan-primary mt-1">•</span>
                      <span>Mobile app sync</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BondPulse */}
        <section id="bondpulse" className="mb-20">
          <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-purple-secondary">
            <div className="flex items-start gap-4 mb-6">
              <span className="text-6xl">❤️</span>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-3xl font-bold text-white-text">BondPulse</h2>
                  <span className="bg-purple-secondary text-white-text text-sm px-3 py-1 rounded-full font-semibold">
                    IN DEVELOPMENT
                  </span>
                </div>
                <p className="text-xl text-purple-secondary font-semibold mb-4">
                  Your emotional clarity companion
                </p>
                <p className="text-light-text text-lg mb-6">
                  Jewelry-grade cuff wearable for humans featuring emotional state detection, two-way bonding signals, 
                  and real-time wellness monitoring.
                </p>
                <div className="bg-dark-bg rounded-lg p-6 mb-6">
                  <h3 className="text-xl font-bold text-white-text mb-4">Key Features:</h3>
                  <ul className="space-y-3 text-light-text">
                    <li className="flex items-start gap-3">
                      <span className="text-purple-secondary mt-1">•</span>
                      <span>HRV monitoring</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-secondary mt-1">•</span>
                      <span>Breath sensing</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-secondary mt-1">•</span>
                      <span>E-Ink display</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-secondary mt-1">•</span>
                      <span>Haptic feedback</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-secondary mt-1">•</span>
                      <span>Thermal cues</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FamilyBond */}
        <section id="familybond" className="mb-20">
          <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-purple-secondary">
            <div className="flex items-start gap-4 mb-6">
              <span className="text-6xl">👨‍👩‍👧‍👦</span>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-3xl font-bold text-white-text">FamilyBond</h2>
                  <span className="bg-purple-secondary text-white-text text-sm px-3 py-1 rounded-full font-semibold">
                    IN DEVELOPMENT
                  </span>
                </div>
                <p className="text-xl text-purple-secondary font-semibold mb-4">
                  The family emotional mesh network
                </p>
                <p className="text-light-text text-lg mb-6">
                  Multi-human emotional network supporting parents, children, couples, long-distance relationships, 
                  and elderly care through synchronized emotional monitoring.
                </p>
                <div className="bg-dark-bg rounded-lg p-6 mb-6">
                  <h3 className="text-xl font-bold text-white-text mb-4">Key Features:</h3>
                  <ul className="space-y-3 text-light-text">
                    <li className="flex items-start gap-3">
                      <span className="text-purple-secondary mt-1">•</span>
                      <span>HRV alignment</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-secondary mt-1">•</span>
                      <span>Group bonding modes</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-secondary mt-1">•</span>
                      <span>Emotional support sequences</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-secondary mt-1">•</span>
                      <span>Elder care monitoring</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Games Section */}
        <section id="games" className="mb-20">
          <h2 className="text-3xl font-bold text-white-text mb-8 text-center">Gaming Ecosystem</h2>
          
          {/* Energy Crush */}
          <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-gray-800 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <span className="text-6xl">🎮</span>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-white-text">Energy Crush</h3>
                  <span className="bg-purple-secondary text-white-text text-sm px-3 py-1 rounded-full font-semibold">
                    IN DEVELOPMENT
                  </span>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-light-text mb-4">
                      <strong className="text-white-text">Genre:</strong> Casual Match-3 Puzzle (iOS + Android)
                    </p>
                    <p className="text-light-text mb-4">
                      <strong className="text-white-text">Target:</strong> 35-55 year olds, 200M+ Indian mobile gamers
                    </p>
                    <p className="text-light-text mb-4">
                      <strong className="text-white-text">Token:</strong> DC earning focus
                    </p>
                  </div>
                  <div>
                    <p className="text-light-text">
                      <strong className="text-cyan-primary">Unique Feature:</strong> Calm = score boost, Biometric integration
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Emotional Arena */}
          <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-gray-800">
            <div className="flex items-start gap-4 mb-6">
              <span className="text-6xl">⚔️</span>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-white-text">Emotional Arena</h3>
                  <span className="bg-gray-600 text-white-text text-sm px-3 py-1 rounded-full font-semibold">
                    PLANNED
                  </span>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-light-text mb-4">
                      <strong className="text-white-text">Genre:</strong> Competitive Skill PvP (iOS + Android)
                    </p>
                    <p className="text-light-text mb-4">
                      <strong className="text-white-text">Target:</strong> 18-35 year olds
                    </p>
                    <p className="text-light-text mb-4">
                      <strong className="text-white-text">Token:</strong> DC + DX tournaments
                    </p>
                  </div>
                  <div>
                    <p className="text-light-text">
                      <strong className="text-cyan-primary">Unique Feature:</strong> HRV = character power, Emotional control wins
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/contact"
            className="bg-cyan-primary text-dark-bg px-8 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition inline-block"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}

