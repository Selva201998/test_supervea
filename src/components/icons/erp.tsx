const ERP = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
  >
    {/* Top cylinder — primary database */}
    <ellipse cx="12" cy="5.5" rx="7" ry="2.5" fill="#6366F1" />
    <rect x="5" y="5.5" width="14" height="4" fill="#6366F1" />
    <ellipse cx="12" cy="9.5" rx="7" ry="2.5" fill="#4F46E5" />

    {/* Middle cylinder */}
    <rect x="5" y="9.5" width="14" height="4" fill="#818CF8" />
    <ellipse cx="12" cy="13.5" rx="7" ry="2.5" fill="#6366F1" />

    {/* Bottom cylinder */}
    <rect x="5" y="13.5" width="14" height="4" fill="#A5B4FC" />
    <ellipse cx="12" cy="17.5" rx="7" ry="2.5" fill="#818CF8" />

    {/* Highlight lines on top face */}
    <ellipse
      cx="12"
      cy="5.5"
      rx="7"
      ry="2.5"
      fill="none"
      stroke="#C7D2FE"
      strokeWidth="0.75"
    />
    {/* Shine line */}
    <path
      d="M7.5 5.2 Q10 4.2 12.5 5"
      stroke="#E0E7FF"
      strokeWidth="0.6"
      strokeLinecap="round"
      opacity=".7"
    />
  </svg>
);

export default ERP;
