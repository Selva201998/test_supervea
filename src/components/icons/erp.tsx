const ERP = () => (
    <svg className="h-full w-full" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        {/* Top cylinder — primary database */}
        <ellipse cx="12" cy="5.5" fill="#6366F1" rx="7" ry="2.5" />
        <rect fill="#6366F1" height="4" width="14" x="5" y="5.5" />
        <ellipse cx="12" cy="9.5" fill="#4F46E5" rx="7" ry="2.5" />

        {/* Middle cylinder */}
        <rect fill="#818CF8" height="4" width="14" x="5" y="9.5" />
        <ellipse cx="12" cy="13.5" fill="#6366F1" rx="7" ry="2.5" />

        {/* Bottom cylinder */}
        <rect fill="#A5B4FC" height="4" width="14" x="5" y="13.5" />
        <ellipse cx="12" cy="17.5" fill="#818CF8" rx="7" ry="2.5" />

        {/* Highlight lines on top face */}
        <ellipse cx="12" cy="5.5" fill="none" rx="7" ry="2.5" stroke="#C7D2FE" strokeWidth="0.75" />
        {/* Shine line */}
        <path d="M7.5 5.2 Q10 4.2 12.5 5" opacity=".7" stroke="#E0E7FF" strokeLinecap="round" strokeWidth="0.6" />
    </svg>
);

export default ERP;
