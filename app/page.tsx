import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-dark-bg py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Image
              src="/daryx_logo.png"
              alt="DARYX Logo"
              width={80}
              height={80}
              className="h-20 w-20"
              priority
            />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white-text mb-4">
            DARYX Tech Inc.
          </h1>
          <p className="text-lg md:text-2xl text-cyan-primary mb-6 font-semibold">
            Quantum Leap Into Tomorrow&apos;s Data Frontier
          </p>
          <p className="text-lg text-light-text max-w-3xl mx-auto mb-12">
            Energy Intelligence ecosystem transforming the future of emotional technology, 
            cross-species bonding, and data-driven wellness solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-cyan-primary text-dark-bg px-8 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition"
            >
              Explore Products
            </Link>
            <Link
              href="/about"
              className="bg-dark-card border border-cyan-primary text-cyan-primary px-8 py-3 rounded-lg font-semibold hover:bg-dark-card/80 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-dark-card py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white-text text-center mb-12">
            Our Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-primary mb-2">1</div>
              <div className="text-light-text">Flagship Product</div>
              <div className="text-sm text-gray-400 mt-1">PawsomeBond</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-secondary mb-2">100M</div>
              <div className="text-light-text">DX Token Supply</div>
              <div className="text-sm text-gray-400 mt-1">Fixed Premium Token</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-success mb-2">3</div>
              <div className="text-light-text">Core Products</div>
              <div className="text-sm text-gray-400 mt-1">In Development</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-primary mb-2">2</div>
              <div className="text-light-text">Gaming Titles</div>
              <div className="text-sm text-gray-400 mt-1">Coming Soon</div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Overview Section */}
      <section className="bg-dark-bg py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white-text text-center mb-4">
            Our Products
          </h2>
          <p className="text-light-text text-center mb-12 max-w-2xl mx-auto">
            Revolutionary technology bridging emotional intelligence with cutting-edge hardware and software solutions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* PawsomeBond Card */}
            <div className="bg-dark-card p-6 rounded-lg border border-gray-800 hover:border-cyan-primary transition">
              <div className="text-4xl mb-4">🐕</div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-white-text">PawsomeBond</h3>
                <span className="bg-green-success text-white-text text-xs px-2 py-1 rounded">PROTOTYPE READY</span>
              </div>
              <p className="text-light-text text-sm mb-4">
                The world&apos;s first cross-species emotional technology
              </p>
              <Link
                href="/products#pawsomebond"
                className="text-cyan-primary hover:underline text-sm"
              >
                Learn more →
              </Link>
            </div>

            {/* BondPulse Card */}
            <div className="bg-dark-card p-6 rounded-lg border border-gray-800 hover:border-purple-secondary transition">
              <div className="text-4xl mb-4">❤️</div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-white-text">BondPulse</h3>
                <span className="bg-purple-secondary text-white-text text-xs px-2 py-1 rounded">IN DEVELOPMENT</span>
              </div>
              <p className="text-light-text text-sm mb-4">
                Your emotional clarity companion
              </p>
              <Link
                href="/products#bondpulse"
                className="text-cyan-primary hover:underline text-sm"
              >
                Learn more →
              </Link>
            </div>

            {/* FamilyBond Card */}
            <div className="bg-dark-card p-6 rounded-lg border border-gray-800 hover:border-purple-secondary transition">
              <div className="text-4xl mb-4">👨‍👩‍👧‍👦</div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-white-text">FamilyBond</h3>
                <span className="bg-purple-secondary text-white-text text-xs px-2 py-1 rounded">IN DEVELOPMENT</span>
              </div>
              <p className="text-light-text text-sm mb-4">
                The family emotional mesh network
              </p>
              <Link
                href="/products#familybond"
                className="text-cyan-primary hover:underline text-sm"
              >
                Learn more →
              </Link>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link
              href="/products"
              className="bg-cyan-primary text-dark-bg px-8 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition inline-block"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-dark-card py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white-text mb-4">
            Ready to Explore the Future?
          </h2>
          <p className="text-light-text mb-8 text-lg">
            Join us in revolutionizing emotional intelligence technology and creating deeper connections.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-cyan-primary text-dark-bg px-8 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition"
            >
              Get in Touch
            </Link>
            <Link
              href="/tokenomics"
              className="bg-dark-bg border border-cyan-primary text-cyan-primary px-8 py-3 rounded-lg font-semibold hover:bg-dark-card transition"
            >
              Learn About Tokenomics
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

