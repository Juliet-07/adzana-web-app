/** SVG sprite: logo, icons and shared gradients. Rendered once in Layout. */
export default function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gSpec" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#47D7A3" />
          <stop offset=".33" stopColor="#71B7FF" />
          <stop offset=".67" stopColor="#7C5CF4" />
          <stop offset="1" stopColor="#F5475B" />
        </linearGradient>
        <linearGradient id="gBV" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3E94F4" />
          <stop offset="1" stopColor="#7C5CF4" />
        </linearGradient>
        <linearGradient id="gVC" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7C5CF4" />
          <stop offset="1" stopColor="#F5475B" />
        </linearGradient>
        <linearGradient id="gMB" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1FB584" />
          <stop offset="1" stopColor="#3E94F4" />
        </linearGradient>
        <linearGradient id="gAreaB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#71B7FF" stopOpacity=".4" />
          <stop offset="1" stopColor="#71B7FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gAreaV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5B3FD6" stopOpacity=".3" />
          <stop offset="1" stopColor="#5B3FD6" stopOpacity="0" />
        </linearGradient>

        <symbol id="adzana-mark" viewBox="0 0 459.59 480.27">
          <path
            fill="currentColor"
            fillRule="nonzero"
            d="M459.59 480.27l-149.12 -480.28 -185.76 0.05 -95.39 210.1c-46.26,124.42 -49.33,104.28 76.88,104.12 0.13,0 0.27,-0.01 0.4,0 0.53,0.03 1.1,0.05 0.73,1.09l-0.06 0.16 -59.42 164.72 141.36 -0.12c44.24,-147.63 41.99,-131.26 -78.77,-166.73 -0.74,-0.22 -0.48,-0.74 -0.37,-1.14l36.6 -98.69 68.91 -168.56 123.13 435.25 120.9 0.03z"
          />
        </symbol>

        <symbol id="adzana-wordmark" viewBox="0 0 833.89 210.66">
          <path
            fill="#71B7FF"
            fillRule="nonzero"
            d="M201.58 210.66l-65.41 -210.66 -81.48 0.02 -41.84 92.15c-20.29,54.57 -21.64,45.74 33.72,45.67 0.06,0 0.12,-0 0.18,0 0.23,0.02 0.48,0.02 0.32,0.48l-0.03 0.07 -26.06 72.25 62 -0.05c19.4,-64.76 18.42,-57.57 -34.55,-73.13 -0.32,-0.1 -0.21,-0.33 -0.16,-0.5l16.05 -43.29 30.22 -73.94 54.01 190.91 53.03 0.01z"
          />
          <g fill="currentColor" fillRule="nonzero">
            <path d="M297.7 52.48l34.26 0 46.15 111.34 -24.58 0 -11.74 -28.71 -54.72 0 -12.05 28.71 -23.95 0 46.63 -111.34zm36.16 62.49l-19.51 -46.79 -19.51 46.79 39.02 0z" />
            <path d="M421.65 163.82c-14.59,0 -26.12,-3.97 -34.58,-11.9 -8.46,-7.93 -12.69,-19.14 -12.69,-33.62 0,-14.59 4.18,-25.83 12.53,-33.7 8.35,-7.88 19.77,-11.82 34.26,-11.82l21.73 0 0 -25.54 20.62 0 0 116.58 -41.87 0zm-26.33 -45.52c0,8.78 2.35,15.38 7.06,19.83 4.71,4.44 11.55,6.66 20.54,6.66l19.98 0 0 -52.97 -19.98 0c-8.99,0 -15.83,2.19 -20.54,6.58 -4.71,4.39 -7.06,11.02 -7.06,19.91z" />
            <polygon points="534.19,91.81 474.23,91.81 474.23,72.62 558.29,72.62 558.29,97.21 500.4,144.63 558.29,144.63 558.29,163.82 474.23,163.82 474.23,140.82 " />
            <path d="M594.38 163.82c-8.99,0 -16.18,-2.48 -21.57,-7.45 -5.39,-4.97 -8.09,-11.74 -8.09,-20.3 0,-8.88 2.59,-15.6 7.77,-20.14 5.18,-4.55 12.37,-6.82 21.57,-6.82l31.72 0 0 -6.19c0,-3.91 -0.92,-6.74 -2.78,-8.49 -1.85,-1.74 -5.05,-2.62 -9.6,-2.62l-45.68 0 0 -19.19 49.48 0c10.05,0 17.45,2.38 22.2,7.14 4.76,4.76 7.14,11.37 7.14,19.83l0 64.24 -52.18 0zm-8.88 -27.6c0,3.17 0.85,5.6 2.54,7.3 1.69,1.69 4.02,2.54 6.98,2.54l30.77 0 0 -19.83 -30.77 0c-2.96,0 -5.29,0.82 -6.98,2.46 -1.69,1.64 -2.54,4.15 -2.54,7.53z" />
            <path d="M660.61 72.78l49.96 0c10.15,0 18,2.78 23.55,8.33 5.55,5.55 8.33,13.3 8.33,23.24l0 59.48 -20.62 0 0 -55.51c0,-10.57 -5.18,-15.86 -15.54,-15.86l-25.06 0 0 71.37 -20.62 0 0 -91.04z" />
            <path d="M781.71 163.82c-8.99,0 -16.18,-2.48 -21.57,-7.45 -5.39,-4.97 -8.09,-11.74 -8.09,-20.3 0,-8.88 2.59,-15.6 7.77,-20.14 5.18,-4.55 12.37,-6.82 21.57,-6.82l31.72 0 0 -6.19c0,-3.91 -0.92,-6.74 -2.78,-8.49 -1.85,-1.74 -5.05,-2.62 -9.6,-2.62l-45.68 0 0 -19.19 49.48 0c10.05,0 17.45,2.38 22.2,7.14 4.76,4.76 7.14,11.37 7.14,19.83l0 64.24 -52.18 0zm-8.88 -27.6c0,3.17 0.85,5.6 2.54,7.3 1.69,1.69 4.02,2.54 6.98,2.54l30.77 0 0 -19.83 -30.77 0c-2.96,0 -5.29,0.82 -6.98,2.46 -1.69,1.64 -2.54,4.15 -2.54,7.53z" />
          </g>
        </symbol>

        <symbol id="i-digital" viewBox="0 0 24 24">
          <path d="M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 15.5z" />
          <path d="M8 21h8M12 17v4" />
          <path d="M6.5 10.5h2.5l1.5-3 2.5 6 1.5-3h3" />
        </symbol>
        <symbol id="i-training" viewBox="0 0 24 24">
          <path d="M2 9l10-5 10 5-10 5z" />
          <path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" />
          <path d="M22 9v6" />
        </symbol>
        <symbol id="i-heart" viewBox="0 0 24 24">
          <path d="M12 20.5s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7.4 4.5 4.5 0 0 1 20 10c0 5.8-8 10.5-8 10.5z" />
          <path d="M12 10v5M9.5 12.5h5" />
        </symbol>
        <symbol id="i-research" viewBox="0 0 24 24">
          <path d="M9 3h6M10 3v6.2L4.6 18.4A2 2 0 0 0 6.3 21.5h11.4a2 2 0 0 0 1.7-3.1L14 9.2V3" />
          <path d="M7.6 15h8.8" />
        </symbol>
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </symbol>
        <symbol id="i-chevron" viewBox="0 0 24 24">
          <path d="M6 9l6 6 6-6" />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </symbol>
        <symbol id="i-menu" viewBox="0 0 24 24">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </symbol>
        <symbol id="i-close" viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6L6 18" />
        </symbol>
        <symbol id="i-shield" viewBox="0 0 24 24">
          <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z" />
          <path d="M9 12l2 2 4-4" />
        </symbol>
        <symbol id="i-users" viewBox="0 0 24 24">
          <circle cx="9.5" cy="8" r="3.2" />
          <path d="M3.5 20v-1.2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4V20" />
          <path d="M16 4.9a3.2 3.2 0 0 1 0 6.2M20.5 20v-1.2a4 4 0 0 0-2.8-3.8" />
        </symbol>
        <symbol id="i-user" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="3.6" />
          <path d="M5 20.5c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
        </symbol>
        <symbol id="i-calendar" viewBox="0 0 24 24">
          <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
          <path d="M8 3.5v4M16 3.5v4M4 10.5h16" />
        </symbol>
        <symbol id="i-chart" viewBox="0 0 24 24">
          <path d="M5 20v-6M12 20V6M19 20v-10" />
        </symbol>
        <symbol id="i-link" viewBox="0 0 24 24">
          <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
          <path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" />
        </symbol>
        <symbol id="i-message" viewBox="0 0 24 24">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z" />
        </symbol>
        <symbol id="i-video" viewBox="0 0 24 24">
          <rect x="3" y="6" width="12" height="12" rx="2.5" />
          <path d="M15 10.5l6-3.5v10l-6-3.5" />
        </symbol>
        <symbol id="i-file" viewBox="0 0 24 24">
          <path d="M5 4.5h10l4 4V19.5A1.5 1.5 0 0 1 17.5 21h-11A1.5 1.5 0 0 1 5 19.5z" />
          <path d="M14 4.5V9h5M8.5 13h7M8.5 16.5h7" />
        </symbol>
        <symbol id="i-pulse" viewBox="0 0 24 24">
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </symbol>
        <symbol id="i-stetho" viewBox="0 0 24 24">
          <path d="M6 3v6a4 4 0 0 0 8 0V3" />
          <path d="M10 13v2.5a4.5 4.5 0 0 0 9 0V14" />
          <circle cx="19" cy="11.5" r="2.5" />
        </symbol>
        <symbol id="i-book" viewBox="0 0 24 24">
          <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z" />
          <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z" />
        </symbol>
        <symbol id="i-globe" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
        </symbol>
        <symbol id="i-building" viewBox="0 0 24 24">
          <path d="M5 21V5.5A1.5 1.5 0 0 1 6.5 4h8A1.5 1.5 0 0 1 16 5.5V21M16 10h2.5a1.5 1.5 0 0 1 1.5 1.5V21M3 21h18M9 8h3M9 12h3M9 16h3" />
        </symbol>
        <symbol id="i-lock" viewBox="0 0 24 24">
          <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
          <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
        </symbol>
        <symbol id="i-spark" viewBox="0 0 24 24">
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
          <path d="M19 16v4M17 18h4" />
        </symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </symbol>
        <symbol id="i-alert" viewBox="0 0 24 24">
          <path d="M12 4l9 16H3z" />
          <path d="M12 10v4M12 17h.01" />
        </symbol>
        <symbol id="i-target" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r=".8" />
        </symbol>
        <symbol id="i-hand" viewBox="0 0 24 24">
          <path d="M12 20.5s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7.4 4.5 4.5 0 0 1 20 10c0 5.8-8 10.5-8 10.5z" />
        </symbol>
        <symbol id="i-layers" viewBox="0 0 24 24">
          <path d="M12 3l9 5-9 5-9-5z" />
          <path d="M3 13l9 5 9-5" />
        </symbol>
        <symbol id="i-sim" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4M9 10h6M12 7v6" />
        </symbol>
        <symbol id="i-pin" viewBox="0 0 24 24">
          <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </symbol>
      </defs>
    </svg>
  )
}
