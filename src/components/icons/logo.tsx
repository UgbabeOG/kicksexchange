import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 40"
      width="120"
      height="24"
      role="img"
      aria-labelledby="logoTitle logoDesc"
      {...props}
    >
      <title id="logoTitle">Kicks Exchange Logo</title>
      <desc id="logoDesc">The logo for Kicks Exchange, featuring stylized text and a sneaker icon.</desc>
      <g fill="currentColor">
        <path d="M14.73 2.27h-4.3l-2.6 6.13-2.58-6.13H.9l5.85 13.1v8.36h4.3V15.37L16.9 2.27h-2.17zM28.4 23.73c-2.08 0-3.88-.75-5.38-2.25s-2.25-3.3-2.25-5.38c0-2.07.75-3.88 2.25-5.38s3.3-2.25 5.38-2.25c2.07 0 3.88.75 5.38 2.25s2.25 3.3 2.25 5.38c0 2.08-.75 3.88-2.25 5.38s-3.3 2.25-5.38 2.25zm0-3.15c.9 0 1.68-.33 2.34-.98.66-.65.98-1.43.98-2.25s-.33-1.6-.98-2.25c-.66-.65-1.44-.98-2.34-.98s-1.68.33-2.34.98c-.66.65-.98 1.43-.98 2.25s.33 1.6.98 2.25c.66.65 1.44.98 2.34.98zM41.52 23.73c-2.08 0-3.88-.75-5.38-2.25s-2.25-3.3-2.25-5.38c0-2.07.75-3.88 2.25-5.38s3.3-2.25 5.38-2.25c2.07 0 3.88.75 5.38 2.25s2.25 3.3 2.25 5.38c0 2.08-.75 3.88-2.25 5.38s-3.3 2.25-5.38 2.25zm0-3.15c.9 0 1.68-.33 2.34-.98.66-.65.98-1.43.98-2.25s-.33-1.6-.98-2.25c-.66-.65-1.44-.98-2.34-.98s-1.68.33-2.34.98c-.66.65-.98 1.43-.98 2.25s.33 1.6.98 2.25c.66.65 1.44.98 2.34.98z" />
        <text x="5" y="38" fontFamily="'Space Grotesk', sans-serif" fontSize="12" fontWeight="bold">
          KICKS EXCHANGE
        </text>
      </g>
    </svg>
  );
}
