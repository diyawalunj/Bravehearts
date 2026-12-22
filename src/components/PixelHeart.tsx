interface PixelHeartProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function PixelHeart({ className = 'w-8 h-7', variant = 'light' }: PixelHeartProps) {
  const fill = variant === 'light' ? '#D9D9D9' : '#0A0A0A';
  const shine = variant === 'light' ? '#FFFFFF' : '#D9D9D9';

  return (
    <svg
      viewBox="0 0 13 11"
      className={className}
      fill="none"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {/* Row 0 */}
      <rect x="2" y="0" width="3" height="1" fill={fill} />
      <rect x="8" y="0" width="3" height="1" fill={fill} />
      {/* Row 1 */}
      <rect x="1" y="1" width="5" height="1" fill={fill} />
      <rect x="7" y="1" width="5" height="1" fill={fill} />
      {/* Row 2 */}
      <rect x="0" y="2" width="13" height="1" fill={fill} />
      {/* Row 3 */}
      <rect x="0" y="3" width="13" height="1" fill={fill} />
      {/* Row 4 */}
      <rect x="0" y="4" width="13" height="1" fill={fill} />
      {/* Row 5 */}
      <rect x="1" y="5" width="11" height="1" fill={fill} />
      {/* Row 6 */}
      <rect x="2" y="6" width="9" height="1" fill={fill} />
      {/* Row 7 */}
      <rect x="3" y="7" width="7" height="1" fill={fill} />
      {/* Row 8 */}
      <rect x="4" y="8" width="5" height="1" fill={fill} />
      {/* Row 9 */}
      <rect x="5" y="9" width="3" height="1" fill={fill} />
      {/* Row 10 */}
      <rect x="6" y="10" width="1" height="1" fill={fill} />
      {/* Specular pixel shine matching the attached logo */}
      <rect x="2" y="2" width="2" height="1" fill={shine} />
      <rect x="2" y="3" width="1" height="1" fill={shine} />
    </svg>
  );
}
