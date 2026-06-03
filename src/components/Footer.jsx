import { Link } from 'react-router-dom';
import { Globe, MessageCircle, ExternalLink, Mail } from 'lucide-react';

const footerLinks = {
  Product: [
    { label: 'Features', path: '/#features' },
    { label: 'Pricing', path: '/#pricing' },
    { label: 'FAQ', path: '/#faq' },
  ],
  Company: [
    { label: 'About', path: '/#about' },
    { label: 'Blog', path: '/#' },
    { label: 'Careers', path: '/#' },
  ],
  Support: [
    { label: 'Contact', path: '/#contact' },
    { label: 'Documentation', path: '/#' },
    { label: 'Privacy Policy', path: '/#' },
  ],
};

const socialLinks = [
  { icon: Globe, href: 'https://github.com', label: 'GitHub' },
  { icon: MessageCircle, href: 'https://twitter.com', label: 'Twitter' },
  { icon: ExternalLink, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:hello@skillx.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-surface-50 dark:bg-dark-900 border-t border-surface-200 dark:border-surface-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="font-bold text-xl text-surface-900 dark:text-white">SKILLX</span>
            </Link>
            <p className="text-sm text-surface-500 dark:text-surface-400 mb-6 max-w-xs">
              AI-powered platform for language learning and translation. Break barriers, connect globally.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-surface-400 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-sm text-surface-900 dark:text-white mb-4 uppercase tracking-wider">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.path}
                      className="text-sm text-surface-500 dark:text-surface-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-surface-200 dark:border-surface-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-surface-400 dark:text-surface-500">
            &copy; {new Date().getFullYear()} SKILLX. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="/#" className="text-sm text-surface-400 dark:text-surface-500 hover:text-surface-600 dark:hover:text-surface-300 transition-colors">
              Terms of Service
            </a>
            <a href="/#" className="text-sm text-surface-400 dark:text-surface-500 hover:text-surface-600 dark:hover:text-surface-300 transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
