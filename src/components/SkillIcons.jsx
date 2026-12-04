import React from 'react';

const iconMap = {
  Java: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M18 33c-3 .9 1.8 2.7 5.6 2.9 3.2.2 6.8-.3 9.4-1.3-.8.6-1.4 1.1-2 1.5-5.6 1.5-16.5.8-13.4-2.5.4-.4.4-.6.4-.6Z" fill="#5382A1" />
      <path d="M17 28.5c-3.4.9 2.1 2.9 6.6 3.1 2.7.1 5.7-.3 8-.9l-1.4 1.1c-4.9 1.2-15.1.7-13.2-2.6v-.7Z" fill="#5382A1" />
      <path d="M27.3 21.3c1.8 2-1.4 3.8-1.4 3.8s4.5-2.3 2.4-5.2c-1.9-2.7-3.4-4 4.6-8.6 0 0-12.6 3.1-5.6 10Z" fill="#E76F00" />
      <path d="M21.8 24.4c-1.5-1.7.4-3.7 2.8-5.4 2.4-1.7 4.4-3.6 3.2-6.8 0 0 .9 2.3-3.1 5.4-3.8 3-5.2 4.9-2.9 6.8Z" fill="#E76F00" />
      <path d="M35.5 34.4s1.3 1.1-1.4 1.9c-5.1 1.5-21.3 2-25.8.1-1.6-.7 1.4-1.7 2.4-1.9.9-.2 1.4-.2 1.4-.2-1.7-1.2-10.7 2.3-4.6 3.3 16.6 2.7 30.3-1.2 28-3.2Z" fill="#5382A1" />
      <path d="M19.5 23.7s-6.9 1.6-2.4 2.2c1.9.3 5.6.2 9.1-.1 2.8-.2 5.7-.7 5.7-.7l-1.6.9c-5.8 1.5-16.9.8-13.7-.7 2.7-1.3 2.9-1.6 2.9-1.6Z" fill="#5382A1" />
    </svg>
  ),
  'JavaScript (ES6+)': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="36" height="36" rx="6" fill="#F7DF1E" />
      <path d="M24.2 33.4c.7 1.2 1.5 2 3.1 2 1.4 0 2.3-.7 2.3-1.6 0-1.1-.9-1.5-2.4-2.2l-.8-.4c-2.4-1-4-2.3-4-5 0-2.5 1.9-4.4 4.9-4.4 2.1 0 3.6.7 4.7 2.6l-2.6 1.7c-.6-1-1.2-1.4-2.1-1.4s-1.5.6-1.5 1.4c0 1 .6 1.4 2 2l.8.4c2.8 1.2 4.4 2.4 4.4 5.2 0 3-2.4 4.7-5.5 4.7-3.1 0-5.1-1.5-6.1-3.4l2.8-1.6Zm-10.5.3c.5.9 1 1.7 2.2 1.7 1.1 0 1.8-.4 1.8-2.1V22.1h3.4v11.3c0 3.4-2 5-4.9 5-2.6 0-4.2-1.4-5-3l2.5-1.7Z" fill="#171717" />
    </svg>
  ),
  SQL: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <ellipse cx="24" cy="13" rx="14" ry="5" fill="#38BDF8" />
      <path d="M10 13v8c0 2.8 6.3 5 14 5s14-2.2 14-5v-8c0 2.8-6.3 5-14 5s-14-2.2-14-5Z" fill="#0284C7" />
      <path d="M10 21v8c0 2.8 6.3 5 14 5s14-2.2 14-5v-8c0 2.8-6.3 5-14 5s-14-2.2-14-5Z" fill="#0369A1" />
      <path d="M10 29v7c0 2.8 6.3 5 14 5s14-2.2 14-5v-7c0 2.8-6.3 5-14 5s-14-2.2-14-5Z" fill="#075985" />
    </svg>
  ),
  'Spring Boot': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M24 5L40.5 14.5v19L24 43 7.5 33.5v-19L24 5Z" fill="#6DB33F" />
      <circle cx="24" cy="24" r="9.5" stroke="#FFFFFF" strokeWidth="3.2" strokeDasharray="48 12" strokeLinecap="round" />
      <path d="M24 12v10" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  ),
  'Spring Security': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M24 5L39 11v11c0 10.5-6.4 17.7-15 21-8.6-3.3-15-10.5-15-21V11l15-6Z" fill="#6DB33F" />
      <rect x="18" y="22" width="12" height="10" rx="2" fill="#FFFFFF" />
      <path d="M20.5 22v-3a3.5 3.5 0 0 1 7 0v3" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M24 5L40 14.2v19.6L24 43 8 33.8V14.2L24 5Z" fill="#539E43" />
      <path d="M24 14.5c4.8 0 8.5 2.5 8.5 6.3h-4c0-1.7-1.9-2.8-4.5-2.8-2.7 0-4.4 1-4.4 2.5 0 1.3 1.1 2 4.8 2.5 5 .7 8.4 2 8.4 5.9 0 3.7-3.4 6.2-8.8 6.2-5.4 0-8.8-2.6-8.9-6.6h4c.1 2 2.1 3.1 4.9 3.1 2.9 0 4.6-1 4.6-2.5 0-1.4-1.2-2.1-5.1-2.6-4.8-.7-8.1-2-8.1-5.7 0-3.8 3.5-6.3 8.6-6.3Z" fill="#FFFFFF" />
    </svg>
  ),
  'Express.js': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="19" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
      <text x="24" y="29" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700" fontFamily="monospace">
        ex
      </text>
    </svg>
  ),
  'REST APIs': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="12" cy="24" r="5" fill="#38BDF8" />
      <circle cx="36" cy="13" r="5" fill="#A78BFA" />
      <circle cx="36" cy="35" r="5" fill="#34D399" />
      <path d="M16.5 21.8L31.5 15.2M16.5 26.2L31.5 32.8" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  JWT: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M24 6v12m0 12v12M8.4 15l10.4 6m10.4 6l10.4 6M39.6 15l-10.4 6M18.8 27L8.4 33" stroke="#FB015B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M15 8.4l6 10.4m6 10.4l6 10.4M33 8.4l-6 10.4M21 29.2l-6 10.4" stroke="#00B9F1" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  ),
  RBAC: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="19" cy="17" r="6" fill="#F472B6" />
      <path d="M9 37c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
      <path d="M35 20l6 2.5v5.2c0 4.5-2.6 7.7-6 9.3-3.4-1.6-6-4.8-6-9.3v-5.2L35 20Z" fill="#A78BFA" />
    </svg>
  ),
  'React.js': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="3.6" fill="#61DAFB" />
      <ellipse cx="24" cy="24" rx="18" ry="7" stroke="#61DAFB" strokeWidth="2.2" />
      <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" stroke="#61DAFB" strokeWidth="2.2" />
      <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" stroke="#61DAFB" strokeWidth="2.2" />
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="36" height="36" rx="6" fill="#3178C6" />
      <path d="M12.5 24.5h11v3h-3.8V38h-3.5V27.5h-3.7v-3Zm15.4 10.1c.7 1.1 1.8 1.8 3.4 1.8 1.4 0 2.3-.6 2.3-1.4 0-1-.8-1.4-2.5-2l-.9-.3c-2.5-.9-3.9-2.2-3.9-4.5 0-2.5 2-4.3 5-4.3 2.2 0 3.7.7 4.7 2.3l-2.5 1.6c-.6-.9-1.3-1.3-2.2-1.3-1 0-1.6.5-1.6 1.3 0 .9.6 1.3 2.1 1.9l.9.3c2.8 1 4.4 2.2 4.4 4.8 0 2.8-2.3 4.6-5.6 4.6-3.1 0-5.1-1.4-6.1-3.2l2.5-1.7Z" fill="#FFFFFF" />
    </svg>
  ),
  'Tailwind CSS': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M24 12c-5.3 0-8.7 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5.4 2.6 1.5 3.8 2.7 2 2 4.3 4.3 9.2 4.3 5.3 0 8.7-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-.4-2.6-1.5-3.8-2.7-2-2-4.3-4.3-9.2-4.3ZM14 24c-5.3 0-8.7 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5.4 2.6 1.5 3.8 2.7 2 2 4.3 4.3 9.2 4.3 5.3 0 8.7-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-.4-2.6-1.5-3.8-2.7-2-2-4.3-4.3-9.2-4.3Z" fill="#38BDF8" />
    </svg>
  ),
  'HTML5 / CSS3': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M9 8h30l-2.8 29.5L24 41l-12.2-3.5L9 8Z" fill="#E34F26" />
      <path d="M24 10.5V38.4l9.8-2.8L36 10.5H24Z" fill="#EF652A" />
      <path d="M15.2 15.5h17.6l-.4 4H19.4l.4 4h12.2l-1 10.2L24 36l-7-2.2-.5-5.3h3.9l.3 2.5 3.3 1 3.4-1 .4-4.1H16.2l-1-11.4Z" fill="#FFFFFF" />
    </svg>
  ),
  Bootstrap: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <rect x="7" y="8" width="34" height="32" rx="7" fill="#7952B3" />
      <path d="M18.5 15.5h7.2c3.5 0 5.8 1.8 5.8 4.6 0 1.9-1.1 3.4-2.9 4 2.3.5 3.7 2.2 3.7 4.5 0 3.2-2.5 5.1-6.5 5.1h-7.3V15.5Zm3.8 7.5h3c1.6 0 2.5-.8 2.5-2.1s-.9-2.1-2.5-2.1h-3V23Zm0 7.5h3.3c1.8 0 2.8-.9 2.8-2.3s-1-2.3-2.8-2.3h-3.3v4.6Z" fill="#FFFFFF" />
    </svg>
  ),
  MySQL: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="18" fill="#00758F" />
      <path d="M14 29c3-8 8-13 15-13 3.5 0 5.5 2 5.5 4.5 0 3-3 4.5-6 4.5-2 0-3.5 1-4.5 3" stroke="#F29111" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="29.5" cy="19.5" r="1.5" fill="#FFFFFF" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M24 6s9.5 9.6 9.5 21.4c0 6.8-4.1 11.4-9.5 14.6-5.4-3.2-9.5-7.8-9.5-14.6C14.5 15.6 24 6 24 6Z" fill="#47A248" />
      <path d="M24 6v36" stroke="#C5E8C3" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  'Spring Data JPA': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <ellipse cx="24" cy="13" rx="13" ry="4.5" fill="#6DB33F" />
      <path d="M11 13v10c0 2.5 5.8 4.5 13 4.5s13-2 13-4.5V13c0 2.5-5.8 4.5-13 4.5S11 15.5 11 13Z" fill="#5A9A32" />
      <path d="M11 23v11c0 2.5 5.8 4.5 13 4.5s13-2 13-4.5V23c0 2.5-5.8 4.5-13 4.5S11 25.5 11 23Z" fill="#477E25" />
    </svg>
  ),
  Hibernate: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M12 8h11l5.5 10.5H17.5L12 8Z" fill="#BCAE79" />
      <path d="M12 8l5.5 10.5L12 29 6.5 18.5 12 8Z" fill="#59666C" />
      <path d="M25 40h11l5.5-10.5h-11L25 40Z" fill="#BCAE79" />
      <path d="M36 40l-5.5-10.5L36 19l5.5 10.5L36 40Z" fill="#59666C" />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M41.2 21.8L26.2 6.8a3.1 3.1 0 0 0-4.4 0l-3.6 3.6 4.6 4.6a3.7 3.7 0 0 1 4.7 4.7l4.4 4.4a3.7 3.7 0 1 1-2.2 2.1l-4.1-4.1v10.8a3.7 3.7 0 1 1-3-.1V21.7a3.7 3.7 0 0 1-2-4.9L16 12.2 6.8 21.4a3.1 3.1 0 0 0 0 4.4l15 15a3.1 3.1 0 0 0 4.4 0l15-15a3.1 3.1 0 0 0 0-4Z" fill="#F05032" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M24 6C14 6 6 14.1 6 24.2c0 8 5.2 14.8 12.3 17.2.9.2 1.2-.4 1.2-.9v-3.2c-5 1.1-6.1-2.4-6.1-2.4-.8-2.1-2-2.7-2-2.7-1.6-1.1.1-1.1.1-1.1 1.8.1 2.8 1.9 2.8 1.9 1.6 2.8 4.2 2 5.3 1.5.2-1.2.6-2 1.1-2.4-4-.5-8.2-2-8.2-9 0-2 .7-3.6 1.9-4.9-.2-.5-.8-2.4.2-4.9 0 0 1.5-.5 5 1.9a17 17 0 0 1 9 0c3.5-2.4 5-1.9 5-1.9 1 2.5.4 4.4.2 4.9 1.2 1.3 1.9 2.9 1.9 4.9 0 7-4.2 8.5-8.3 9 .7.6 1.2 1.7 1.2 3.4v5c0 .5.3 1.1 1.2.9C36.8 39 42 32.2 42 24.2 42 14.1 34 6 24 6Z" fill="#F8FAFC" />
    </svg>
  ),
  Postman: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="18" fill="#FF6C37" />
      <path d="M18 30l12-12m0 0h-8m8 0v8" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Swagger: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="18" fill="#85EA2D" />
      <text x="24" y="29" textAnchor="middle" fill="#173647" fontSize="15" fontWeight="800" fontFamily="monospace">
        {'{...}'}
      </text>
    </svg>
  ),
  Maven: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <rect x="6" y="10" width="36" height="28" rx="6" fill="#C71A36" />
      <path d="M14 31V17h4l6 8 6-8h4v14h-3.8v-8.5l-5.2 6.8h-2l-5.2-6.8V31H14Z" fill="#FFFFFF" />
    </svg>
  ),
  Docker: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M15 20h4v4h-4v-4Zm5 0h4v4h-4v-4Zm5 0h4v4h-4v-4Zm-5-5h4v4h-4v-4Zm5 0h4v4h-4v-4Zm-15 5h4v4h-4v-4Z" fill="#2496ED" />
      <path d="M40.5 23.2c-1-.7-3.3-.9-5.1-.5-.2-1.8-1.3-3.3-2.6-4.2l-.6-.4-.4.6c-.8 1.2-1 3-.3 4.4.4.8 1 1.4 1.8 1.8H7.2l-.1.9c-.4 4.1.7 8.2 3.3 11 2.4 2.5 5.9 3.7 10.6 3.7 10.1 0 17.6-4.6 21-13 1.4.1 4.2 0 5.6-2.8l.2-.4-.3-.1c-.8-.5-4.3-1-7-1Z" fill="#2496ED" />
    </svg>
  ),
  Render: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <rect x="8" y="8" width="32" height="32" rx="8" fill="#46E3B7" />
      <path d="M17 31V17h9.5a5 5 0 0 1 0 10H21v4h-4Zm4-8h5.2a1.8 1.8 0 0 0 0-3.6H21V23Z" fill="#0F172A" />
    </svg>
  ),
  Cloudinary: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M36.5 34H13.8a7.8 7.8 0 0 1-.8-15.5A10.5 10.5 0 0 1 33 17a8.5 8.5 0 0 1 3.5 17Z" fill="#3448C5" />
      <path d="M24 19v10m0-10l-4 4m4-4l4 4" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'Model Context Protocol (MCP)': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="24" cy="12" r="4" fill="#BD93F9" />
      <circle cx="12" cy="34" r="4" fill="#FF79C6" />
      <circle cx="36" cy="34" r="4" fill="#8BE9FD" />
      <path d="M21.8 15.5L14.2 30.5M26.2 15.5l7.6 15M16 34h16" stroke="#F8F8F2" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  ),
  'Stitch MCP': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <rect x="8" y="8" width="32" height="32" rx="8" fill="#8B5CF6" />
      <path d="M15 24l6-6 6 6 6-6M15 30l6-6 6 6 6-6" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'Supabase MCP': (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <path d="M26.8 40.5c-.9 1.1-2.8.5-2.8-1V27h13.5c2.2 0 3.4 2.5 2 4.2L26.8 40.5Z" fill="#3ECF8E" />
      <path d="M21.2 7.5c.9-1.1 2.8-.5 2.8 1V21H10.5c-2.2 0-3.4-2.5-2-4.2L21.2 7.5Z" fill="#3ECF8E" opacity="0.8" />
    </svg>
  ),
  Gemini: (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="geminiGrad" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4285F4" />
          <stop offset="0.5" stopColor="#9B72CB" />
          <stop offset="1" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path d="M24 6c1.5 10.2 7.8 16.5 18 18-10.2 1.5-16.5 7.8-18 18-1.5-10.2-7.8-16.5-18-18 10.2-1.5 16.5-7.8 18-18Z" fill="url(#geminiGrad)" />
    </svg>
  ),
};

export default function SkillIcon({ name }) {
  return (
    iconMap[name] || (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    )
  );
}

