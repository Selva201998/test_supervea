const Tableau = () => (
    <svg className="h-full w-full" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        {/* Centre cross — dark blue */}
        <rect fill="#1F4172" height="16" rx="1" width="3" x="10.5" y="4" />
        <rect fill="#1F4172" height="3" rx="1" width="16" x="4" y="10.5" />
        {/* Top-right cross — orange */}
        <rect fill="#E8762D" height="11" rx="1" width="2.5" x="17.5" y="1" />
        <rect fill="#E8762D" height="2.5" rx="1" width="11" x="13" y="5.25" />
        {/* Bottom-left cross — grey */}
        <rect fill="#8B9DC3" height="11" rx="1" width="2.5" x="4" y="12" />
        <rect fill="#8B9DC3" height="2.5" rx="1" width="11" x="0" y="16.25" />
        {/* Top-left cross — red */}
        <rect fill="#C72037" height="11" rx="1" width="2.5" x="4" y="1" />
        <rect fill="#C72037" height="2.5" rx="1" width="11" x="0" y="5.25" />
        {/* Bottom-right cross — teal */}
        <rect fill="#59A5D8" height="11" rx="1" width="2.5" x="17.5" y="12" />
        <rect fill="#59A5D8" height="2.5" rx="1" width="11" x="13" y="16.25" />
    </svg>
);

export default Tableau;
