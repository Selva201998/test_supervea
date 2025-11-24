export default function Workday() {
    return (
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
            <title>Workday</title>
            <g fill="none" fillRule="evenodd">
                {/* Background */}
                <rect fill="#1B6EC2" height="512" rx="90" width="512" />

                {/* Workday Arc */}
                <path
                    d="M120 300c10-90 90-150 180-150s170 60 180 150"
                    stroke="#F58025"
                    strokeLinecap="round"
                    strokeWidth="40"
                />

                {/* W Letter */}
                <path
                    d="M170 320l30 90 35-80 35 80 30-90"
                    stroke="#FFFFFF"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="30"
                />
            </g>
        </svg>
    );
}
