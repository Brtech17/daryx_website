import Image from 'next/image';

export default function About() {
  return (
    <div className="min-h-screen bg-dark-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Mission Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white-text mb-6">
              About DARYX
            </h1>
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-cyan-primary mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-light-text leading-relaxed">
                DARYX Tech Inc. is dedicated to revolutionizing the future of emotional intelligence technology. 
                We create innovative solutions that bridge the gap between human emotions and cutting-edge technology, 
                enabling deeper connections, better wellness, and transformative experiences through our Energy Intelligence ecosystem.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section>
          <h2 className="text-3xl font-bold text-white-text text-center mb-12">Our Team</h2>
          
          <div className="space-y-16">
            {/* Darian */}
            <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-cyan-primary">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <Image
                    src="/darian_photo.png"
                    alt="Abdul Sattar (Darian)"
                    width={200}
                    height={200}
                    className="rounded-lg object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-white-text mb-2">Abdul Sattar (Darian)</h3>
                  <p className="text-xl text-cyan-primary font-semibold mb-4">Founder & CEO</p>
                  <div className="mb-4">
                    <p className="text-light-text mb-2">
                      <strong className="text-white-text">Education:</strong> M.S. Electrical Engineering, CSUN
                    </p>
                  </div>
                  <p className="text-light-text leading-relaxed">
                    Creator of the Energy Intelligence ecosystem. Background in renewable energy, biosensing, and wearable technology. 
                    Darian brings a unique vision that combines technical expertise with a passion for improving human and animal well-being 
                    through innovative technology solutions.
                  </p>
                </div>
              </div>
            </div>

            {/* Gagana */}
            <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-purple-secondary">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <Image
                    src="/gagana_photo.png"
                    alt="Gagana Sringeri"
                    width={200}
                    height={200}
                    className="rounded-lg object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-white-text mb-2">Gagana Sringeri</h3>
                  <p className="text-xl text-purple-secondary font-semibold mb-4">Product Development Advisor</p>
                  <div className="mb-4">
                    <p className="text-light-text mb-2">
                      <strong className="text-white-text">Education:</strong> M.S. Electrical Engineering, CSUF
                    </p>
                    <p className="text-light-text mb-2">
                      <strong className="text-white-text">Role:</strong> Wireless Engineer II at Qualcomm (formerly Charter Communications)
                    </p>
                    <p className="text-light-text">
                      <strong className="text-white-text">LinkedIn:</strong>{' '}
                      <a 
                        href="https://www.linkedin.com/in/gaganasringeri" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-cyan-primary hover:underline"
                      >
                        https://www.linkedin.com/in/gaganasringeri
                      </a>
                    </p>
                  </div>
                  <p className="text-light-text leading-relaxed">
                    Expertise in RF systems, wireless protocols, and embedded device development. Gagana brings deep technical knowledge 
                    in wireless communication systems that is essential for developing our wearable technology products.
                  </p>
                </div>
              </div>
            </div>

            {/* Choying */}
            <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-purple-secondary">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <Image
                    src="/choying_photo.png"
                    alt="Choying Huynh"
                    width={200}
                    height={200}
                    className="rounded-lg object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-white-text mb-2">Choying Huynh</h3>
                  <p className="text-xl text-purple-secondary font-semibold mb-4">Advisor</p>
                  <div className="mb-4">
                    <p className="text-light-text">
                      <strong className="text-white-text">LinkedIn:</strong>{' '}
                      <a 
                        href="https://tinyurl.com/ysf9h59p" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-cyan-primary hover:underline"
                      >
                        https://tinyurl.com/ysf9h59p
                      </a>
                    </p>
                  </div>
                  <p className="text-light-text leading-relaxed">
                    WiFi engineering professional with background in meditation and martial arts. Choying bridges ancient practices 
                    with contemporary technology, bringing a unique perspective to the intersection of wellness, mindfulness, and 
                    technical innovation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Company Info */}
        <section className="mt-20">
          <div className="bg-dark-card rounded-lg p-8 md:p-12 border border-gray-800">
            <h2 className="text-2xl font-bold text-white-text mb-6 text-center">Company Information</h2>
            <div className="grid md:grid-cols-2 gap-8 text-center md:text-left">
              <div>
                <p className="text-light-text mb-4">
                  <strong className="text-white-text">Company Name:</strong> DARYX Tech Inc.
                </p>
                <p className="text-light-text mb-4">
                  <strong className="text-white-text">Legal Structure:</strong> Delaware C-Corporation
                </p>
              </div>
              <div>
                <p className="text-light-text mb-4">
                  <strong className="text-white-text">Locations:</strong> California, USA / Dubai, UAE
                </p>
                <p className="text-light-text">
                  <strong className="text-white-text">Website:</strong>{' '}
                  <a href="https://www.daryxtech.com" className="text-cyan-primary hover:underline">
                    www.daryxtech.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

