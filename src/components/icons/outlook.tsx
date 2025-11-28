export default function Outlook() {
    return (
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
            <title>Microsoft Outlook</title>
            <g fill="none" fillRule="evenodd">
                {/* White Background */}
                <rect fill="#FFFFFF" height="512" rx="90" width="512" />

                {/* Outlook Envelope Icon */}
                {/* Main envelope body - Blue */}
                <rect fill="#0078D4" height="200" rx="8" width="280" x="116" y="156" />

                {/* Envelope flap - Dark Blue */}
                <path d="M 116 156 L 256 256 L 396 156 Z" fill="#005A9E" />

                {/* White envelope front lines */}
                <line stroke="#FFFFFF" strokeLinecap="round" strokeWidth="12" x1="140" x2="256" y1="190" y2="270" />
                <line stroke="#FFFFFF" strokeLinecap="round" strokeWidth="12" x1="372" x2="256" y1="190" y2="270" />

                {/* Light accent dot (Outlook glyph marker) */}
                <circle cx="140" cy="140" fill="#0078D4" r="16" />
            </g>
        </svg>
    );
}
