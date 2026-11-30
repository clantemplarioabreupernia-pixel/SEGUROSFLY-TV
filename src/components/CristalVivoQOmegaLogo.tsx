import React from 'react';
import { SEGUROSFLYLogo } from './CristalLogo';

export const CristalVivoQSEGUROSFLYLogo: React.FC<{ size?: string; showText?: boolean; className?: string }> = ({ size = 'md', showText = true, className = '' }) => (
  <SEGUROSFLYLogo size={size} showText={showText} className={className} />
);




