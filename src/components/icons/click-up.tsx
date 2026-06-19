const ClickUp = () => (
    <svg className="h-full w-full" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0 18.338 3.012 16c1.998 2.658 4.154 3.925 6.553 3.925 2.39 0 4.51-1.256 6.47-3.895l3.037 2.311C16.544 21.396 13.483 23.5 9.565 23.5 5.64 23.5 2.48 21.38 0 18.338z"
            fill="url(#clickup-a)"
        />
        <path d="M9.553.5.012 9.962l2.85 2.946L9.57 5.734l6.691 7.183 2.851-2.946L9.553.5z" fill="url(#clickup-b)" />
        <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="clickup-a" x1="0" x2="19.072" y1="20" y2="20">
                <stop stopColor="#8930FD" />
                <stop offset="1" stopColor="#49CCF9" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="clickup-b" x1=".012" x2="19.112" y1="6.848" y2="6.848">
                <stop stopColor="#FF02F0" />
                <stop offset="1" stopColor="#FFC800" />
            </linearGradient>
        </defs>
    </svg>
);

export default ClickUp;
