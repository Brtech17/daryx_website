import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white-text font-bold text-lg mb-4">DARYX</h3>
            <p className="text-light-text text-sm">
              Quantum Leap Into Tomorrow&apos;s Data Frontier
            </p>
          </div>
          <div>
            <h4 className="text-white-text font-semibold mb-4">Pages</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-light-text hover:text-cyan-primary text-sm">Home</Link></li>
              <li><Link href="/products" className="text-light-text hover:text-cyan-primary text-sm">Products</Link></li>
              <li><Link href="/tokenomics" className="text-light-text hover:text-cyan-primary text-sm">Tokenomics</Link></li>
              <li><Link href="/about" className="text-light-text hover:text-cyan-primary text-sm">About</Link></li>
              <li><Link href="/contact" className="text-light-text hover:text-cyan-primary text-sm">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white-text font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-light-text text-sm">
              <li>DARYX Tech Inc.</li>
              <li>Delaware C-Corporation</li>
              <li>California, USA</li>
              <li>Dubai, UAE</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white-text font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-light-text text-sm">
              <li>Darian@daryxtech.com</li>
              <li>+1 909-512-2571</li>
              <li><a href="https://www.daryxtech.com" className="hover:text-cyan-primary">www.daryxtech.com</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-light-text text-sm">
          <p>&copy; {new Date().getFullYear()} DARYX Tech Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

