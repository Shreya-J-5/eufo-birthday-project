'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  FaBirthdayCake,
  FaCameraRetro,
  FaEnvelopeOpenText,
  FaGamepad,
  FaGift,
  FaHeart,
  FaHome,
  FaMagic,
  FaMusic,
  FaRegStickyNote,
} from 'react-icons/fa';
import type { IconType } from 'react-icons';

const navItems: { icon: IconType; label: string; href: string }[] = [
  { icon: FaHome, label: 'Home', href: '/' },
  { icon: FaCameraRetro, label: 'Memories', href: '/memories' },
  { icon: FaHeart, label: 'Reasons', href: '/reasons' },
  { icon: FaEnvelopeOpenText, label: 'Letters', href: '/letters' },
  { icon: FaBirthdayCake, label: 'Wishes', href: '/wishes' },
  { icon: FaGift, label: 'Gifts', href: '/gifts' },
  { icon: FaMusic, label: 'Music', href: '/music' },
  { icon: FaGamepad, label: 'Games', href: '/games' },
  { icon: FaRegStickyNote, label: 'Wish Wall', href: '/wish-wall' },
  { icon: FaMagic, label: 'Surprise', href: '/surprise' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <motion.nav
      className="glass-strong fixed bottom-5 left-1/2 z-50 flex max-w-[calc(100vw-1rem)] -translate-x-1/2 gap-1 overflow-x-auto rounded-full px-2 py-2 md:bottom-auto md:top-5 md:gap-2 md:px-3"
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.25, duration: 0.75, type: 'spring' }}
      aria-label="Birthday universe navigation"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <motion.div
            key={item.href}
            className="relative shrink-0 rounded-full"
            style={{
              background: isActive ? 'linear-gradient(135deg, #F8BBD0, #FFE5F1)' : 'transparent',
              boxShadow: isActive ? '0 8px 24px rgba(212, 120, 156, 0.22)' : 'none',
            }}
            whileHover={{ scale: 1.12, y: -3 }}
            whileTap={{ scale: 0.92 }}
          >
            <Link
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className="relative grid h-11 w-11 place-items-center rounded-full text-[#8B5A6B] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#D4789C] md:h-12 md:w-12"
            >
              <Icon aria-hidden className="text-lg md:text-xl" />
              {isActive && (
                <motion.span
                  className="absolute -bottom-0.5 h-1.5 w-1.5 rounded-full bg-[#D4789C]"
                  layoutId="nav-dot"
                />
              )}
            </Link>
          </motion.div>
        );
      })}
    </motion.nav>
  );
}
