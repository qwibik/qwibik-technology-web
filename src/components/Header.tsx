'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  // Detect scroll to change header style
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'Solutions',
      submenu: [
        { 
          label: 'Custom Software Development', 
          href: '/solutions/custom-software',
          icon: '💻',
          description: 'Build tailored applications'
        },
        { 
          label: 'Cloud & Infrastructure', 
          href: '/solutions/cloud-infrastructure',
          icon: '☁️',
          description: 'Scalable cloud solutions'
        },
        { 
          label: 'AI & Data Platforms', 
          href: '/solutions/ai-ml',
          icon: '🤖',
          description: 'AI-powered intelligence'
        },
        { 
          label: 'Fintech & Payment Systems', 
          href: '/solutions/fintech-platforms',
          icon: '💳',
          description: 'Financial technology platforms'
        },
        { 
          label: 'Enterprise Integrations & APIs', 
          href: '/solutions',
          icon: '🔗',
          description: 'Connect your systems'
        },
        { 
          label: 'Digital Transformation', 
          href: '/solutions',
          icon: '🚀',
          description: 'Modernize your business'
        },
      ],
    },
    {
      label: 'Services',
      submenu: [
        { 
          label: 'Strategy & Discovery', 
          href: '/services/strategy-discovery',
          icon: '🎯',
          description: 'Plan your transformation'
        },
        { 
          label: 'UX / UI Design', 
          href: '/services/ui-ux-design',
          icon: '🎨',
          description: 'Beautiful user experiences'
        },
        { 
          label: 'Software Engineering', 
          href: '/services/software-engineering',
          icon: '⚙️',
          description: 'Expert development'
        },
        { 
          label: 'DevOps & Cloud Operations', 
          href: '/services/devops-cloud',
          icon: '🛠️',
          description: 'Deploy with confidence'
        },
        { 
          label: 'Quality Assurance & Testing', 
          href: '/services',
          icon: '✓',
          description: 'Ensure reliability'
        },
        { 
          label: 'Support & Maintenance', 
          href: '/services/support-maintenance',
          icon: '📞',
          description: 'Always there for you'
        },
      ],
    },
    {
      label: 'Industries',
      submenu: [
        { 
          label: 'Fintech & Financial Services', 
          href: '/industries/fintech',
          icon: '🏦',
          description: 'Financial innovation'
        },
        { 
          label: 'Healthcare & Life Sciences', 
          href: '/industries/healthcare',
          icon: '⚕️',
          description: 'Healthcare solutions'
        },
        { 
          label: 'Logistics & Supply Chain', 
          href: '/industries/logistics',
          icon: '📦',
          description: 'Supply chain excellence'
        },
        { 
          label: 'Retail & eCommerce', 
          href: '/industries/retail',
          icon: '🛍️',
          description: 'Retail transformation'
        },
        { 
          label: 'Manufacturing & Industrial', 
          href: '/industries',
          icon: '🏭',
          description: 'Industrial solutions'
        },
        { 
          label: 'Public Sector & Government', 
          href: '/industries/public-sector',
          icon: '🏛️',
          description: 'Government technology'
        },
      ],
    },
    {
      label: 'Case Studies',
      submenu: [
        { 
          label: 'All Case Studies', 
          href: '/case-studies',
          icon: '📋',
          description: 'View all projects'
        },
        { 
          label: 'Enterprise Solutions', 
          href: '/case-studies',
          icon: '🏢',
          description: 'Enterprise projects'
        },
        { 
          label: 'Fintech Implementations', 
          href: '/case-studies',
          icon: '💰',
          description: 'Fintech success stories'
        },
        { 
          label: 'Cloud & Infrastructure Projects', 
          href: '/case-studies',
          icon: '☁️',
          description: 'Cloud migrations'
        },
        { 
          label: 'AI & Data Projects', 
          href: '/case-studies',
          icon: '📊',
          description: 'Data-driven results'
        },
      ],
    },
    {
      label: 'Insights',
      submenu: [
        { 
          label: 'Blog & Articles', 
          href: '/blog',
          icon: '📝',
          description: 'Latest insights'
        },
        { 
          label: 'Industry Reports', 
          href: '/reports',
          icon: '📈',
          description: 'Market research'
        },
        { 
          label: 'Whitepapers & Guides', 
          href: '/whitepapers',
          icon: '📖',
          description: 'In-depth guides'
        },
        { 
          label: 'Technology Insights', 
          href: '/resources',
          icon: '💡',
          description: 'Tech trends'
        },
        { 
          label: 'Events & Webinars', 
          href: '/resources',
          icon: '🎤',
          description: 'Join our events'
        },
      ],
    },
    {
      label: 'Company',
      submenu: [
        { 
          label: 'About Qwibik', 
          href: '/about',
          icon: '📍',
          description: 'Our story'
        },
        { 
          label: 'Leadership Team', 
          href: '/about',
          icon: '👥',
          description: 'Meet the team'
        },
        { 
          label: 'Our Approach', 
          href: '/about',
          icon: '🎯',
          description: 'Our methodology'
        },
        { 
          label: 'Partners & Certifications', 
          href: '/about',
          icon: '⭐',
          description: 'Our credentials'
        },
        { 
          label: 'Careers', 
          href: '/careers',
          icon: '💼',
          description: 'Join our team'
        },
      ],
    },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled
        ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-lg'
        : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className={`text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent transition-all duration-300 flex-shrink-0 ${
            isScrolled
              ? 'from-gray-900 to-blue-600'
              : 'from-white to-blue-200'
          }`}>
            Qwibik
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center justify-center flex-1 px-8">
            {menuItems.map((item) => (
              <div key={item.label} className="relative group">
                {item.href ? (
                  <Link
                    href={item.href}
                    className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
                      isActive(item.href)
                        ? isScrolled ? 'text-blue-600 bg-blue-50' : 'text-blue-200 bg-white/10'
                        : isScrolled ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100' : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium flex items-center gap-1 ${
                    isScrolled
                      ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}>
                    {item.label}
                    <svg className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </button>
                )}

                {/* Mega Menu Dropdown */}
                {item.submenu && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 origin-top pt-2 w-max">
                    <div className="bg-white border border-gray-100 shadow-2xl rounded-xl overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full">
                          {item.submenu.map((subitem, idx) => (
                            <Link
                              key={idx}
                              href={subitem.href}
                              className="group/item p-4 rounded-lg hover:bg-white transition-all duration-200 hover:shadow-md"
                            >
                              <div className="flex items-start gap-3">
                                <span className="text-2xl flex-shrink-0">{subitem.icon}</span>
                                <div>
                                  <p className="font-semibold text-gray-900 group-hover/item:text-blue-600 transition-colors text-sm">
                                    {subitem.label}
                                  </p>
                                  <p className="text-xs text-gray-500 group-hover/item:text-gray-600 transition-colors mt-1">
                                    {subitem.description}
                                  </p>
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex gap-4 flex-shrink-0">
            <Link
              href="/contact"
              className={`px-6 py-2.5 rounded-lg transition-all duration-200 font-medium transform hover:scale-105 ${
                isScrolled
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:shadow-lg hover:from-blue-700 hover:to-blue-800'
                  : 'bg-white text-blue-600 hover:shadow-lg hover:bg-blue-50'
              }`}
            >
              Talk to an Expert
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden transition-colors flex-shrink-0 ${
              isScrolled ? 'text-gray-600 hover:text-gray-900' : 'text-white/80 hover:text-white'
            }`}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`lg:hidden mt-4 pb-4 border-t transition-all duration-200 pt-4 animate-in fade-in ${
            isScrolled
              ? 'border-gray-200 bg-white/95'
              : 'border-white/10 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-md'
          }`}>
            {menuItems.map((item) => (
              <div key={item.label}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className={`block px-4 py-3 rounded-lg transition-colors duration-200 font-medium ${
                      isActive(item.href)
                        ? isScrolled ? 'text-blue-600 bg-blue-50' : 'text-blue-200 bg-white/10'
                        : isScrolled ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100' : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 font-medium flex items-center justify-between ${
                        isScrolled
                          ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                          : 'text-white/80 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {item.label}
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openDropdown === item.label ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </button>

                    {/* Mobile Submenu */}
                    {openDropdown === item.label && item.submenu && (
                      <div className={`rounded-lg mx-2 my-2 overflow-hidden animate-in fade-in duration-200 ${
                        isScrolled
                          ? 'bg-gray-50'
                          : 'bg-white/10 backdrop-blur-sm'
                      }`}>
                        {item.submenu.map((subitem, idx) => (
                          <Link
                            key={idx}
                            href={subitem.href}
                            className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-200 border-b last:border-b-0 ${
                              isScrolled
                                ? 'text-gray-600 hover:text-blue-600 hover:bg-white'
                                : 'text-white/70 hover:text-white hover:bg-white/10'
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <span className="text-lg">{subitem.icon}</span>
                            <div>
                              <p className="font-medium">{subitem.label}</p>
                              <p className="text-xs text-gray-500">{subitem.description}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}

            {/* Mobile CTA */}
            <Link
              href="/contact"
              className={`block mt-4 px-6 py-3 rounded-lg transition-all duration-200 font-medium text-center transform hover:scale-105 ${
                isScrolled
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:shadow-lg'
                  : 'bg-white text-blue-600 hover:shadow-lg'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Talk to an Expert
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
