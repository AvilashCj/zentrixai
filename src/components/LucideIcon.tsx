import React from 'react';
import * as Icons from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = '', size = 24 }: LucideIconProps) {
  // Safe lookup with dynamic fallback
  const IconComponent = (Icons as any)[name];
  
  if (!IconComponent) {
    // If the icon is not found, fallback to Sparkles or Cpu
    const FallbackIcon = Icons.Sparkles || Icons.Cpu || Icons.HelpCircle;
    return <FallbackIcon className={className} size={size} />;
  }
  
  return <IconComponent className={className} size={size} />;
}
