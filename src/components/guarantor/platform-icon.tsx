import { Instagram, Twitter, Facebook, Video, Zap } from 'lucide-react';

interface PlatformIconProps {
  platform: string;
  size?: number;
  className?: string;
}

export default function PlatformIcon({ platform, size = 16, className = "" }: PlatformIconProps) {
  switch (platform) {
    case 'instagram': return <Instagram size={size} className={`text-pink-500 ${className}`} />;
    case 'twitter': return <Twitter size={size} className={`text-blue-400 ${className}`} />;
    case 'tiktok': return <svg fill="currentColor" width={size} height={size} viewBox="0 0 24 24" className={`text-teal-400 ${className}`}><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.84-.95-6.43-2.8-1.59-1.87-2.32-4.2-1.86-6.45.54-2.61 2.42-4.8 4.91-5.61.16-.05.33-.1.48-.15.16-.05.33-.09.48-.14.77-.26 1.55-.47 2.32-.69.04 2.11.02 4.23.01 6.34 0 .65-.11 1.3-.22 1.94-.12.65-.33 1.28-.63 1.86-.41.79-1.05 1.43-1.83 1.83-.49.26-.99.44-1.5.55-.18.04-.36.07-.54.09-.39.05-.78.07-1.17.02-.12-.01-.24-.04-.35-.06-.21-.05-.42-.12-.62-.2-.2-.08-.39-.18-.57-.3-.21-.13-.41-.29-.59-.46-.35-.34-.65-.74-.88-1.18-.17-.33-.31-.67-.43-1.01-.06-.17-.11-.34-.16-.51-.06-.2-.09-.4-.12-.6-.03-.2-.05-.4-.06-.6-.01-.2-.01-.4-.01-.6 0-2.09.01-4.18.01-6.27a4.34 4.34 0 0 1 .58-2.11c.52-1.14 1.42-2.04 2.56-2.56.57-.26 1.17-.45 1.77-.57.23-.05.47-.08.7-.12.2-.03.4-.05.59-.08.2-.03.39-.06.59-.08.23-.03.47-.05.7-.08.2-.02.4-.04.59-.06.23-.02.47-.04.7-.06.27-.02.54-.04.81-.05.14-.01.28-.01.42-.01z"/></svg>;
    case 'facebook': return <Facebook size={size} className={`text-blue-600 ${className}`} />;
    case 'youtube': return <Video size={size} className={`text-red-500 ${className}`} />;
    default: return <Zap size={size} className={`text-yellow-400 ${className}`} />;
  }
};
