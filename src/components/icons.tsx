import type { SVGProps } from 'react';

export function LoadingQuill(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8">
      <svg
        viewBox="0 0 80 80"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Loading prompt..."
        className="h-24 w-24"
        {...props}
      >
        <style>
          {`
            .pulse-circle {
              animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            }
            @keyframes pulse {
              0%, 100% {
                opacity: 1;
              }
              50% {
                opacity: .5;
              }
            }
          `}
        </style>
        <circle
          className="pulse-circle"
          cx="40"
          cy="40"
          r="30"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
          fill="hsl(var(--primary) / 0.2)"
        />
        <circle
          cx="40"
          cy="40"
          r="20"
          fill="hsl(var(--primary))"
        />
      </svg>
      <p className="font-headline text-muted-foreground animate-pulse">
        Writing your next idea...
      </p>
    </div>
  );
}
