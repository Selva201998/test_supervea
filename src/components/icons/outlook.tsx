export default function Outlook({ className }: { className?: string }) {
    return (
        <svg aria-hidden="true" className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            {/* Background Blue Envelope Shape */}
            <rect fill="#0078D4" height="24" rx="2" width="32" x="8" y="12" />

            {/* Envelope Flap */}
            <path d="M8 12l16 12L40 12" fill="#fff" />

            {/* Outlook O Panel */}
            <rect fill="#005A9E" height="14" rx="2" width="14" x="26" y="17" />
            <circle cx="33" cy="24" fill="#fff" r="5" />
        </svg>
    );
}
