import { useState } from 'react';
import { LOGO_IMAGE } from '../data';

interface CeresLogoProps {
  className?: string;
  imgClassName?: string;
  size?: 'small' | 'medium' | 'large';
}

export default function CeresLogo({ className = '', imgClassName = '', size = 'medium' }: CeresLogoProps) {
  const [hasError, setHasError] = useState(false);

  // Sizing mapping based on requirement 15:
  // Desktop: 420px (lg:w-[420px]), Tablet: 320px (md:w-[320px]), Mobile: 220px (w-[220px])
  let sizeClasses = '';
  if (size === 'large') {
    sizeClasses = 'w-[220px] h-[220px] md:w-[320px] md:h-[320px] lg:w-[420px] lg:h-[420px]';
  } else if (size === 'medium') {
    sizeClasses = 'w-32 h-32 md:w-40 md:h-40';
  } else {
    sizeClasses = 'w-12 h-12';
  }

  if (hasError) {
    return (
      <div 
        className={`flex flex-col items-center justify-center font-bold text-center tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-amber-300 to-indigo-400 select-none ${className}`}
        style={{ 
          fontFamily: '"Press Start 2P", monospace',
          filter: 'drop-shadow(0 0 15px rgba(168, 85, 247, 0.9)) drop-shadow(0 0 30px rgba(234, 179, 8, 0.5))'
        }}
      >
        <span className="text-lg md:text-xl lg:text-2xl animate-pulse leading-none">
          CERES SMP
        </span>
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center select-none ${sizeClasses} ${className}`}>
      <img
        src={LOGO_IMAGE}
        alt="CERES SMP Logo"
        onError={(e) => {
          console.warn("CERES SMP Logo Missing");
          setHasError(true);
        }}
        className={`w-full h-full object-contain ${imgClassName}`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
