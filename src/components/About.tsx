import { useScrollAnimation } from '../hooks/useScrollAnimation';

function AnimatedSection({ children, className = '', delay = '' }: { children: React.ReactNode; className?: string; delay?: string }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`${className} ${isVisible ? `animate-fade-in-up ${delay} opacity-0` : 'opacity-0'}`}
    >
      {children}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading text-[#1a2332] tracking-wide gold-line">
            Our Legacy
          </h2>
        </AnimatedSection>
        <div className="space-y-12">
          <AnimatedSection delay="animate-delay-100">
            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition-shadow duration-500">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0 md:w-48 overflow-hidden rounded-lg">
                  <img src="/whatsapp_image_2026-01-09_at_12.49.56_(1).jpeg" alt="Justice Yusuf Usman Khan Pathan" className="w-full h-auto object-cover aspect-[3/4] hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex-1">
                  <div className="mb-6">
                    <h3 className="text-2xl font-heading text-[#1a2332]">Late Justice Yusuf Usman Khan Pathan</h3>
                    <p className="text-gray-600">Founder</p>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Justice Pathan served as a Judge over a career spanning more than 40 years in the legal profession. He appeared before the Supreme Court and acted as counsel to private institutions and central government bodies.
                  </p>
                  <p className="text-gray-600 leading-relaxed mt-4">
                    He founded the firm, and its practice continues to be guided by the principles he established.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay="animate-delay-200">
            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition-shadow duration-500">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0 md:w-48 overflow-hidden rounded-lg">
                  <img src="/whatsapp_image_2026-01-09_at_12.49.56_(2).jpeg" alt="Adv. Waris Yusuf Pathan" className="w-full h-auto object-cover aspect-[3/4] hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex-1">
                  <div className="mb-6">
                    <h3 className="text-2xl font-heading text-[#1a2332]">Adv. Waris Yusuf Pathan</h3>
                    <p className="text-gray-600 text-sm">Senior Advocate, National Spokesperson and ex-Member of the Maharashtra Legislative Assembly</p>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Advocate Waris Yusuf Pathan is a senior legal professional with over 30 years of practice before the Supreme Court and India's higher courts. He has served as a Member of the Maharashtra Legislative Assembly and is a National Spokesperson, engaging on legal, constitutional, and public policy issues.
                  </p>
                  <p className="text-gray-600 leading-relaxed mt-4">
                    He has appeared in a range of matters, including some involving high-profile individuals, and continues to represent clients in the firm's practice areas.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay="animate-delay-300">
            <div className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition-shadow duration-500">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0 md:w-48 overflow-hidden rounded-lg">
                  <img src="/whatsapp_image_2026-01-09_at_12.49.56.jpeg" alt="Adv. Arbaz Waris Pathan" className="w-full h-auto object-cover aspect-[3/4] hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex-1">
                  <div className="mb-6">
                    <h3 className="text-2xl font-heading text-[#1a2332]">Adv. Arbaz Waris Pathan</h3>
                    <p className="text-gray-600">Advocate</p>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Advocate Arbaz Waris Pathan is a third-generation lawyer with over 8 years of practice before the Supreme Court and High Courts. He represents the firm's newer generation of advocacy while continuing its established practice areas.
                  </p>
                  <p className="text-gray-600 leading-relaxed mt-4">
                    Following the firm's expansion into Dubai, United Arab Emirates, he oversees its international legal operations, covering civil, criminal, corporate, commercial, arbitration, real estate, and cross-border matters. The Dubai office extends the firm's practice into additional jurisdictions.
                  </p>
                  <p className="text-gray-600 leading-relaxed mt-4">
                    He is also involved in philanthropic initiatives, including as an animal rights activist, providing free legal assistance in matters related to animal welfare and protection laws.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
