import React from 'react';

interface WhatsAppIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

/**
 * Official-style WhatsApp glyph SVG so WhatsApp actions are immediately
 * recognizable across buttons, headers, footers, and cards.
 */
export function WhatsAppIcon({ className = 'h-4 w-4', ...props }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.031 2C6.508 2 2.025 6.483 2.025 12.006c0 1.763.461 3.485 1.337 5.002L2 22l5.118-1.342a9.956 9.956 0 0 0 4.913 1.29h.004c5.522 0 10.005-4.483 10.005-10.006C22.04 6.419 17.554 2 12.031 2Zm5.82 14.23c-.246.693-1.434 1.326-1.988 1.404-.503.071-1.158.101-1.87-.124-.432-.137-.987-.32-1.696-.626-2.981-1.286-4.928-4.294-5.077-4.492-.149-.198-1.21-1.61-1.21-3.072 0-1.462.765-2.181 1.037-2.478.272-.297.594-.371.792-.371.198 0 .396.002.57.01.183.009.429-.07.67.51.248.594.841 2.054.915 2.203.074.149.124.322.025.52-.099.198-.149.322-.297.495-.149.173-.314.387-.446.52-.149.148-.304.31-.13.607.173.297.77 1.27 1.653 2.057 1.135 1.012 2.092 1.326 2.389 1.474.297.149.47.124.644-.074.173-.198.743-.866.941-1.163.198-.297.396-.248.668-.149.272.099 1.733.817 2.03.965.297.149.495.223.57.347.074.124.074.718-.172 1.411Z" />
    </svg>
  );
}
