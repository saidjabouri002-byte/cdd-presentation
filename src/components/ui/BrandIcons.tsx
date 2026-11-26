/** Simplified platform marks drawn as inline SVG (for illustration of channels). */

export function MetaLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size * 1.6} height={size} viewBox="0 0 80 50" aria-label="Meta">
      <defs>
        <linearGradient id="meta-g" x1="0" x2="1">
          <stop offset="0" stopColor="#0064e0" />
          <stop offset="1" stopColor="#0082fb" />
        </linearGradient>
      </defs>
      <path
        d="M8 33c0-11 6-22 13-22 6 0 10 6 19 20 8 13 12 17 17 17 6 0 10-6 10-15 0-11-5-22-12-22-6 0-10 6-15 13"
        fill="none"
        stroke="url(#meta-g)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M8 33c0 8 4 14 10 14 5 0 8-4 14-13" fill="none" stroke="#0064e0" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function GoogleLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Google">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function WhatsAppLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-label="WhatsApp">
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        fill="#fff"
        d="M22.6 18.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.4 1.4.6 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.7-.5zM16 6.5C10.8 6.5 6.5 10.7 6.5 16c0 1.8.5 3.5 1.4 5l-1.5 5.3 5.5-1.4c1.4.8 3 1.2 4.6 1.2 5.2 0 9.5-4.3 9.5-9.5S21.2 6.5 16 6.5z"
        opacity=".0"
      />
      <path
        fill="#fff"
        d="M16 7a9 9 0 0 0-7.7 13.6L7 25l4.5-1.2A9 9 0 1 0 16 7zm5.3 12.7c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.7-1.2-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.8 2c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.1 1.5 1.8 1 .9 1.8 1.1 2.1 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.1.1.7-.1 1.2z"
      />
    </svg>
  );
}

export function LinkedInLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-label="LinkedIn">
      <rect width="32" height="32" rx="7" fill="#0A66C2" />
      <path fill="#fff" d="M9.5 12.5h3v10h-3zM11 8a1.7 1.7 0 1 1 0 3.4A1.7 1.7 0 0 1 11 8zm3.4 4.5h2.9v1.4c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.6 2 3.6 4.6v5.6h-3v-5c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6v5.1h-2.9z" />
    </svg>
  );
}

export function InstagramLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-label="Instagram">
      <defs>
        <radialGradient id="ig-g" cx="30%" cy="107%" r="150%">
          <stop offset="0" stopColor="#fdf497" />
          <stop offset=".05" stopColor="#fdf497" />
          <stop offset=".45" stopColor="#fd5949" />
          <stop offset=".6" stopColor="#d6249f" />
          <stop offset=".9" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#ig-g)" />
      <rect x="7.5" y="7.5" width="17" height="17" rx="5" fill="none" stroke="#fff" strokeWidth="2.2" />
      <circle cx="16" cy="16" r="4" fill="none" stroke="#fff" strokeWidth="2.2" />
      <circle cx="21.2" cy="10.8" r="1.2" fill="#fff" />
    </svg>
  );
}

export function FacebookLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-label="Facebook">
      <circle cx="16" cy="16" r="16" fill="#1877F2" />
      <path fill="#fff" d="M18.2 32V20.6h3.8l.6-4.5h-4.4v-2.8c0-1.3.4-2.2 2.2-2.2h2.3v-4a31 31 0 0 0-3.4-.2c-3.3 0-5.6 2-5.6 5.8v3.4H10v4.5h3.7V32z" />
    </svg>
  );
}

export function YouTubeLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size * 1.4} height={size} viewBox="0 0 42 30" aria-label="YouTube">
      <rect width="42" height="30" rx="8" fill="#FF0000" />
      <path d="M17 9.5v11l9.5-5.5z" fill="#fff" />
    </svg>
  );
}

export function GoogleMapsLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size * 0.72} height={size} viewBox="0 0 26 36" aria-label="Google Maps">
      <path d="M13 0A13 13 0 0 0 0 13c0 9.7 13 23 13 23s13-13.3 13-23A13 13 0 0 0 13 0z" fill="#EA4335" />
      <path d="M3.4 4.3 13 13 22.6 4.3A13 13 0 0 0 13 0 13 13 0 0 0 3.4 4.3z" fill="#4285F4" opacity=".9" />
      <path d="M0 13c0 2.5.8 5.2 2 7.7L13 13 3.4 4.3A13 13 0 0 0 0 13z" fill="#FBBC04" />
      <path d="M13 13 2 20.7C5.6 28 13 36 13 36s2.8-2.9 5.8-7z" fill="#34A853" />
      <circle cx="13" cy="13" r="4.6" fill="#fff" />
    </svg>
  );
}

export function GoogleAdsLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-label="Google Ads">
      <path d="M17.5 6.5a7 7 0 0 1 9.6 2.6l13.5 23.4a7 7 0 1 1-12.1 7L14.9 16.1a7 7 0 0 1 2.6-9.6z" fill="#4285F4" />
      <path d="M17.3 9.1 4.3 31.6a7 7 0 1 0 12.1 7l11-19z" fill="#FBBC04" />
      <circle cx="10.4" cy="35.1" r="7" fill="#34A853" />
    </svg>
  );
}
