import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Support Column */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Help Center</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Get help with a safety issue</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">AirCover</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Anti-discrimination</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Disability support</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Cancellation options</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Report neighborhood concern</a></li>
            </ul>
          </div>

          {/* Hosting Column */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Hosting</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Airbnb your home</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Airbnb your experience</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Airbnb your service</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">AirCover for Hosts</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Hosting resources</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Community forum</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Hosting responsibly</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Airbnb-friendly apartments</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Join a free Hosting class</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Find a co-host</a></li>
            </ul>
          </div>

          {/* Airbnb Column */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Airbnb</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-800 hover:underline">2025 Summer Release</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Newsroom</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Careers</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Investors</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Gift cards</a></li>
              <li><a href="#" className="text-sm text-gray-800 hover:underline">Airbnb.org emergency stays</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            
            {/* Left Side - Copyright and Links */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3 text-sm">
              <div className="flex items-center gap-3">
                <span className="text-gray-800">© 2025 Airbnb, Inc.</span>
                <span className="text-gray-400">·</span>
                <a href="#" className="text-gray-800 hover:underline">Terms</a>
                <span className="text-gray-400">·</span>
                <a href="#" className="text-gray-800 hover:underline">Sitemap</a>
                <span className="text-gray-400">·</span>
                <a href="#" className="text-gray-800 hover:underline">Privacy</a>
                <span className="text-gray-400">·</span>
                <a href="#" className="text-gray-800 hover:underline inline-flex items-center gap-1">
                  Your Privacy Choices
                  <svg className="w-6 h-4" viewBox="0 0 30 14" fill="none">
                    <rect width="30" height="14" rx="7" fill="#0066FF"/>
                    <path d="M7.5 3.5L10.5 6.5L7.5 9.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Right Side - Language, Currency, Social */}
            <div className="flex items-center gap-4">
              {/* Language Selector */}
              <button className="flex items-center gap-2 text-sm font-semibold text-gray-800 hover:underline">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM5.78 8.58a6.95 6.95 0 0 0 4.44 0 7 7 0 0 1-2.22 3.87 7 7 0 0 1-2.22-3.87zm-.82-.58H1.29a6.95 6.95 0 0 0 2.9 4.4A9.03 9.03 0 0 1 4.96 8zm.82-1a6.95 6.95 0 0 0 4.44 0 9.03 9.03 0 0 1 .77 4.4 6.95 6.95 0 0 0 2.9-4.4H5.78zm5.48 0h3.67a6.95 6.95 0 0 0-2.9-4.4A9.03 9.03 0 0 1 11.26 7zm-6.52 0a9.03 9.03 0 0 1 .77-4.4 6.95 6.95 0 0 0-2.9 4.4h2.13zm5.48-5.42A7 7 0 0 1 12.44 5a6.95 6.95 0 0 0-4.44 0 7 7 0 0 1 2.22-3.42zm-4.44 0A7 7 0 0 1 7.56 5a6.95 6.95 0 0 0-4.44 0 7 7 0 0 1 2.22-3.42z"/>
                </svg>
                English (US)
              </button>

              {/* Currency Selector */}
              <button className="text-sm font-semibold text-gray-800 hover:underline">
                RM MYR
              </button>

              {/* Social Media Icons */}
              <div className="flex gap-4">
                {/* Facebook */}
                <a href="#" className="hover:opacity-70">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>

                {/* Twitter/X */}
                <a href="#" className="hover:opacity-70">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>

                {/* Instagram */}
                <a href="#" className="hover:opacity-70">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;