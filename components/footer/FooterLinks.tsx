import React from 'react';
import Link from 'next/link';

const FooterLinks: React.FC = () => {
  const footerSections = [
    {
      title: 'News',
      links: [
        { label: 'Top Stories', href: '/top-stories' },
        { label: 'Breaking News', href: '/breaking' },
        { label: 'Politics', href: '/politics' },
        { label: 'Business', href: '/business' },
        { label: 'Technology', href: '/technology' },
        { label: 'Science', href: '/science' },
      ],
    },
    {
      title: 'Features',
      links: [
        { label: 'Investigations', href: '/investigations' },
        { label: 'Opinion', href: '/opinion' },
        { label: 'Editorials', href: '/editorials' },
        { label: 'Interviews', href: '/interviews' },
        { label: 'Podcasts', href: '/podcasts' },
        { label: 'Video', href: '/video' },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'Subscribe', href: '/subscribe' },
        { label: 'E-Paper', href: '/e-paper' },
        { label: 'Newsletters', href: '/newsletters' },
        { label: 'Mobile Apps', href: '/apps' },
        { label: 'Archives', href: '/archives' },
        { label: 'Reprints', href: '/reprints' },
      ],
    },
    {
      title: 'About',
      links: [
        { label: 'Our Company', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Advertise', href: '/advertise' },
        { label: 'Press Releases', href: '/press' },
        { label: 'Ethics Policy', href: '/ethics' },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {footerSections.map((section) => (
        <div key={section.title}>
          <h3 className="text-lg font-semibold mb-4 text-white">
            {section.title}
          </h3>
          <ul className="space-y-2">
            {section.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default FooterLinks;