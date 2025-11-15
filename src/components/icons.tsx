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
            .quill-path {
              stroke-dasharray: 400;
              stroke-dashoffset: 400;
              animation: quill-draw 2.5s ease-in-out forwards;
            }
            @keyframes quill-draw {
              to {
                stroke-dashoffset: 0;
              }
            }
          `}
        </style>
        <g transform="translate(10, 0) rotate(15, 40, 40) scale(0.9)">
          <path
            className="quill-path"
            d="M62.8,25.2C56,23.7,50.7,30,49.2,36.8s3.3,13.5,10.1,15c6.8,1.5,13.5-3.3,15-10.1S79.3,28.7,72.5,27.2 M17.2,62.8L62.8,17.2"
            stroke="hsl(var(--primary))"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <p className="font-headline text-muted-foreground animate-pulse">
        Writing your next idea...
      </p>
    </div>
  );
}
