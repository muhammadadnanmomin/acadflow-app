import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/lib/config';

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-navy text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <Image
                src="/Digital Learning Flow Icon.png"
                alt={`${siteConfig.name} Logo`}
                width={36}
                height={36}
                className="w-9 h-9 rounded-lg object-cover"
              />
              <div>
                <span className="font-bold text-lg block">{siteConfig.name}</span>
                <span className="text-sm text-gray-400 block">{siteConfig.tagline}</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              An independent educational initiative providing structured preparation resources for ASRB–ICAR CCE aspirants in English.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-teal mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              <li><Link href="/" className="text-sm text-gray-400 hover:text-teal transition-colors">Home</Link></li>
              <li><Link href="/category/asrb-icar-2026" className="text-sm text-gray-400 hover:text-teal transition-colors">ASRB–ICAR 2026</Link></li>
              <li><Link href="/category/common-prelims" className="text-sm text-gray-400 hover:text-teal transition-colors">Common Prelims</Link></li>
              <li><Link href="/category/it-mains" className="text-sm text-gray-400 hover:text-teal transition-colors">IT Mains</Link></li>
              <li><Link href="/resources" className="text-sm text-gray-400 hover:text-teal transition-colors">Study Materials</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-teal mb-4">Resources</h3>
            <ul className="space-y-2.5">
              <li><Link href="/category/practice-mcqs" className="text-sm text-gray-400 hover:text-teal transition-colors">Practice MCQs</Link></li>
              <li><Link href="/articles" className="text-sm text-gray-400 hover:text-teal transition-colors">All Articles</Link></li>
              <li><Link href="/resources" className="text-sm text-gray-400 hover:text-teal transition-colors">Downloads</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-teal mb-4">Information</h3>
            <ul className="space-y-2.5">
              <li><Link href="/about" className="text-sm text-gray-400 hover:text-teal transition-colors">About</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-400 hover:text-teal transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="text-sm text-gray-400 hover:text-teal transition-colors">Privacy Policy</Link></li>
              <li><Link href="/disclaimer" className="text-sm text-gray-400 hover:text-teal transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
