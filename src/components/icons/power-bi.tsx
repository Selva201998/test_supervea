export default function Tableau() {
    return (
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
            <title>Tableau</title>
            <g fill="none" fillRule="evenodd">
                {/* Background */}
                <rect fill="#FFFFFF" height="512" rx="90" width="512" />

                {/* Tableau Starburst (Official multi-color) */}

                {/* Blue (#4C78A8) */}
                <g fill="#4C78A8">
                    <rect height="32" rx="4" width="32" x="240" y="120" />
                    <rect height="32" rx="4" width="32" x="240" y="360" />
                    <rect height="32" rx="4" width="32" x="120" y="240" />
                    <rect height="32" rx="4" width="32" x="360" y="240" />
                </g>

                {/* Red (#DA5C5C) */}
                <g fill="#DA5C5C">
                    <rect height="28" rx="4" width="28" x="180" y="180" />
                    <rect height="28" rx="4" width="28" x="304" y="180" />
                    <rect height="28" rx="4" width="28" x="180" y="304" />
                    <rect height="28" rx="4" width="28" x="304" y="304" />
                </g>

                {/* Orange (#E88C30) */}
                <g fill="#E88C30">
                    <rect height="20" rx="4" width="20" x="240" y="180" />
                    <rect height="20" rx="4" width="20" x="240" y="312" />
                    <rect height="20" rx="4" width="20" x="180" y="240" />
                    <rect height="20" rx="4" width="20" x="312" y="240" />
                </g>

                {/* Light Blue (#72B7B2) */}
                <g fill="#72B7B2">
                    <rect height="16" rx="4" width="16" x="256" y="256" />
                    <rect height="16" rx="4" width="16" x="224" y="256" />
                    <rect height="16" rx="4" width="16" x="256" y="224" />
                    <rect height="16" rx="4" width="16" x="224" y="224" />
                </g>
            </g>
        </svg>
    );
}
