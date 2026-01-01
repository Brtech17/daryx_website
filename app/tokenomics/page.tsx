export default function Tokenomics() {
  const dxDistribution = [
    { label: 'Community', value: 40, color: 'bg-cyan-primary' },
    { label: 'Company Treasury', value: 20, color: 'bg-purple-secondary' },
    { label: 'Strategic Partners', value: 15, color: 'bg-green-success' },
    { label: 'Early Supporters', value: 10, color: 'bg-blue-500' },
    { label: 'Team + Founders', value: 10, color: 'bg-yellow-500' },
    { label: 'Liquidity & Listing', value: 5, color: 'bg-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-dark-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white-text mb-4">
            Tokenomics
          </h1>
          <p className="text-xl text-light-text max-w-3xl mx-auto">
            Dual token ecosystem powering the DARYX Energy Intelligence platform
          </p>
        </div>

        {/* DC Token */}
        <section className="mb-20">
          <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-cyan-primary">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-cyan-primary rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-dark-bg">DC</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white-text">Duranium Credits</h2>
                <p className="text-cyan-primary text-lg font-semibold">Utility Token</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-dark-bg rounded-lg p-6">
                  <h3 className="text-xl font-bold text-white-text mb-4">Token Properties</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-light-text">Supply</span>
                      <span className="text-white-text font-semibold">Infinite (Activity-Based)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-light-text">Reference Price</span>
                      <span className="text-white-text font-semibold">~$0.001</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-light-text">Burn Mechanism</span>
                      <span className="text-white-text font-semibold">On premium purchases</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-dark-bg rounded-lg p-6">
                <h3 className="text-xl font-bold text-white-text mb-4">Purpose</h3>
                <p className="text-light-text mb-4">
                  <strong className="text-cyan-primary">Ecosystem fuel</strong> - The primary utility token for in-platform transactions
                </p>
                <ul className="space-y-2 text-light-text">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-primary mt-1">•</span>
                    <span>Boosters</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-primary mt-1">•</span>
                    <span>Upgrades</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-primary mt-1">•</span>
                    <span>Rituals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-primary mt-1">•</span>
                    <span>Bonding activities</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* DX Token */}
        <section className="mb-20">
          <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-purple-secondary">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-purple-secondary rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-white-text">DX</span>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white-text">Duranium X</h2>
                <p className="text-purple-secondary text-lg font-semibold">Premium Token</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-4">
                <div className="bg-dark-bg rounded-lg p-6">
                  <h3 className="text-xl font-bold text-white-text mb-4">Token Properties</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-light-text">Supply</span>
                      <span className="text-white-text font-semibold">100,000,000 (FIXED)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-light-text">Reference Price</span>
                      <span className="text-white-text font-semibold">~$10</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-light-text">Burn Mechanism</span>
                      <span className="text-white-text font-semibold">No burn (scarce asset)</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-dark-bg rounded-lg p-6">
                <h3 className="text-xl font-bold text-white-text mb-4">Purpose</h3>
                <p className="text-light-text mb-4">
                  <strong className="text-purple-secondary">Store of value</strong> - The premium token for exclusive access and governance
                </p>
                <ul className="space-y-2 text-light-text">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-secondary mt-1">•</span>
                    <span>Governance rights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-secondary mt-1">•</span>
                    <span>Premium access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-secondary mt-1">•</span>
                    <span>Founder Club membership</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* DX Distribution Chart */}
            <div className="bg-dark-bg rounded-lg p-8">
              <h3 className="text-2xl font-bold text-white-text mb-8 text-center">DX Distribution</h3>
              
              {/* Chart Bars */}
              <div className="space-y-4 mb-8">
                {dxDistribution.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-light-text font-medium">{item.label}</span>
                      <span className="text-white-text font-bold">{item.value}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-6 overflow-hidden">
                      <div
                        className={`${item.color} h-full flex items-center justify-end pr-3 transition-all duration-1000`}
                        style={{ width: `${item.value}%` }}
                      >
                        <span className="text-xs font-bold text-dark-bg">{item.value}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Distribution List */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                {dxDistribution.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-4 h-4 ${item.color} rounded`}></div>
                    <div>
                      <div className="text-white-text font-semibold">{item.label}</div>
                      <div className="text-light-text text-sm">{item.value}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Token Comparison */}
        <section className="bg-dark-card rounded-lg p-8 md:p-12 border border-gray-800">
          <h2 className="text-2xl font-bold text-white-text mb-8 text-center">Token Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-4 text-white-text font-semibold">Property</th>
                  <th className="text-center py-4 px-4 text-cyan-primary font-semibold">DC (Duranium Credits)</th>
                  <th className="text-center py-4 px-4 text-purple-secondary font-semibold">DX (Duranium X)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-4 text-light-text">Type</td>
                  <td className="py-4 px-4 text-center text-light-text">Utility Token</td>
                  <td className="py-4 px-4 text-center text-light-text">Premium Token</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-4 text-light-text">Supply</td>
                  <td className="py-4 px-4 text-center text-light-text">Infinite</td>
                  <td className="py-4 px-4 text-center text-light-text">100M (Fixed)</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-4 text-light-text">Price</td>
                  <td className="py-4 px-4 text-center text-light-text">~$0.001</td>
                  <td className="py-4 px-4 text-center text-light-text">~$10</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-4 text-light-text">Primary Use</td>
                  <td className="py-4 px-4 text-center text-light-text">In-platform transactions</td>
                  <td className="py-4 px-4 text-center text-light-text">Governance & Premium Access</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-light-text">Burnable</td>
                  <td className="py-4 px-4 text-center text-light-text">Yes (on premium purchases)</td>
                  <td className="py-4 px-4 text-center text-light-text">No (scarce asset)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

