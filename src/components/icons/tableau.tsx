const Tableau = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
  >
    {/* Centre cross — dark blue */}
    <rect x="10.5" y="4" width="3" height="16" rx="1" fill="#1F4172" />
    <rect x="4" y="10.5" width="16" height="3" rx="1" fill="#1F4172" />
    {/* Top-right cross — orange */}
    <rect x="17.5" y="1" width="2.5" height="11" rx="1" fill="#E8762D" />
    <rect x="13" y="5.25" width="11" height="2.5" rx="1" fill="#E8762D" />
    {/* Bottom-left cross — grey */}
    <rect x="4" y="12" width="2.5" height="11" rx="1" fill="#8B9DC3" />
    <rect x="0" y="16.25" width="11" height="2.5" rx="1" fill="#8B9DC3" />
    {/* Top-left cross — red */}
    <rect x="4" y="1" width="2.5" height="11" rx="1" fill="#C72037" />
    <rect x="0" y="5.25" width="11" height="2.5" rx="1" fill="#C72037" />
    {/* Bottom-right cross — teal */}
    <rect x="17.5" y="12" width="2.5" height="11" rx="1" fill="#59A5D8" />
    <rect x="13" y="16.25" width="11" height="2.5" rx="1" fill="#59A5D8" />
  </svg>
);

export default Tableau;
