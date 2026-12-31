import { cn } from '../../lib/utils';

interface JharkhandMapOutlineProps {
  className?: string;
  strokeWidth?: number;
}

export const JHARKHAND_MAP_PATH =
  'M214.9,0.0L212.8,3.2L210.2,2.4L209.4,7.6L201.7,7.0L199.2,12.7L194.5,14.3L193.1,24.0L189.6,26.3L188.1,37.3L182.3,35.5L181.1,40.8L173.7,36.9L169.0,39.6L164.6,38.3L160.3,42.5L157.9,49.3L149.2,44.4L151.3,38.5L142.0,37.5L140.8,31.4L137.8,29.3L133.5,30.9L128.6,27.4L122.5,26.6L117.3,33.5L118.2,38.5L113.6,37.6L110.7,41.4L100.0,41.3L88.7,48.7L88.4,46.1L80.1,49.1L74.7,41.6L67.6,47.3L60.4,49.0L59.0,53.5L50.6,47.2L49.1,39.5L44.0,39.8L39.2,43.3L34.5,35.8L31.5,40.6L3.8,42.4L3.3,45.9L6.0,49.6L2.6,52.1L3.4,55.6L0.0,62.8L9.8,66.9L12.8,75.1L19.0,76.4L22.4,88.0L30.8,90.0L30.7,87.6L34.5,86.5L32.5,98.6L37.7,101.8L35.9,111.5L40.4,114.1L41.8,120.3L44.0,118.2L53.5,120.8L53.2,124.8L45.5,131.9L44.7,135.4L38.0,137.0L34.2,142.6L40.2,145.1L43.8,150.1L50.0,151.8L59.8,147.9L78.6,147.8L87.8,144.8L90.3,153.2L83.6,164.5L89.4,163.9L95.9,168.8L99.6,162.5L103.4,161.2L114.6,165.2L117.5,164.2L118.7,166.1L125.7,163.7L123.4,169.7L130.5,169.6L135.8,160.2L133.6,156.7L137.2,153.4L135.0,152.2L135.8,147.2L132.8,145.5L137.2,140.6L156.2,153.1L160.4,151.9L167.9,157.1L175.3,158.9L175.9,156.0L179.8,156.2L177.7,149.3L173.3,146.5L175.1,143.4L173.3,139.9L167.7,139.0L167.2,136.0L156.1,129.6L157.6,122.0L161.8,119.6L146.9,118.8L137.1,111.4L130.1,111.9L126.7,100.6L130.2,98.8L128.1,97.0L128.9,94.4L137.1,93.7L137.0,89.1L142.5,90.2L142.7,94.4L149.8,97.1L153.8,94.1L153.5,90.6L157.2,86.7L174.8,83.8L175.5,76.4L181.0,74.3L190.7,78.1L193.6,77.6L192.5,74.6L197.4,76.8L198.0,73.3L200.4,73.1L197.3,66.7L208.7,68.8L210.9,66.7L210.5,62.2L214.2,63.6L216.1,61.5L214.5,60.2L220.6,59.8L218.0,55.3L223.7,52.6L225.9,48.3L226.9,43.4L224.3,38.9L228.5,39.8L231.5,37.9L229.9,37.2L231.1,31.6L226.7,29.6L234.4,21.1L224.4,11.7L225.2,5.6L214.9,0.0Z';

export const JHARKHAND_MAP_SIZE = {
  width: 234.4,
  height: 169.7,
} as const;

export const JHARKHAND_GEO_BOUNDS = {
  minLon: 83.29,
  maxLon: 87.98,
  minLat: 21.95,
  maxLat: 25.32,
} as const;

export function projectToJharkhandMap(latitude: number, longitude: number): { x: number; y: number } {
  const { minLon, maxLon, minLat, maxLat } = JHARKHAND_GEO_BOUNDS;
  const x = ((longitude - minLon) / (maxLon - minLon)) * JHARKHAND_MAP_SIZE.width;
  const y = ((maxLat - latitude) / (maxLat - minLat)) * JHARKHAND_MAP_SIZE.height;
  return { x, y };
}

/**
 * Genuine geographic state outline of Jharkhand (no text).
 * Simplified from Wikimedia Commons vector boundary data (154 points).
 */
export function JharkhandMapOutline({
  className,
  strokeWidth = 10,
}: JharkhandMapOutlineProps) {
  return (
    <svg
      viewBox="-12 -12 258.4 193.7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('block', className)}
    >
      <path
        d={JHARKHAND_MAP_PATH}
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
