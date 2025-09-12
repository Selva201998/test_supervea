"use client";

import Link from "next/link";
import { Github } from "@/components/icons/github";
import { LinkedIn } from "@/components/icons/linkedin";

const socials = [
    {
        name: "LinkedIn",
        icon: LinkedIn,
        href: "https://www.linkedin.com/company/supervea",
    },
    {
        name: "GitHub",
        icon: Github,
        href: "https://github.com/supervea",
    },
];

const footerSections = [
    {
        title: "Compliance",
        links: [
            { name: "Overview", href: "/compliance" },
            { name: "ESIGN Act", href: "/esign-act" },
            { name: "UETA", href: "/ueta" },
            { name: "21 CFR Part 11", href: "/21-cfr-part-11" },
            { name: "SOC2", href: "/soc2" },
        ],
    },
    {
        title: "Features",
        links: [
            { name: "Signing", href: "/features/signing" },
            { name: "Templates", href: "/features/templates" },
            { name: "Direct Link", href: "/features/direct-link" },
            { name: "Teams", href: "/features/teams" },
            { name: "White-label", href: "/features/white-label" },
            { name: "Public Profile", href: "/features/public-profile" },
        ],
    },
    {
        title: "Company",
        links: [
            { name: "Careers", href: "/careers" },
            { name: "About", href: "/about" },
            { name: "Contact", href: "/contact" },
            { name: "Status", href: "/status" },
            { name: "Cookies", href: "/cookies" },
        ],
    },
];

const Footer = () => {
    return (
        <footer className="m-2 rounded-lg bg-[#0f0f0f] text-white md:m-4">
            <div className="mx-auto grid grid-cols-2 gap-10 p-6 md:gap-4 md:p-12">
                <div className="col-span-2 flex flex-col justify-between gap-6 md:col-span-1">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center space-x-2">
                            <h2 className="font-bold text-2xl">Supervea</h2>
                        </div>
                        <div className="flex items-center gap-3">
                            {socials.map(({ name, icon: Icon, href }) => (
                                <a
                                    className="group rounded-full p-1"
                                    href={href}
                                    key={name}
                                    rel="noreferrer"
                                    target="_blank"
                                >
                                    <span className="sr-only">{name}</span>
                                    <Icon className="size-4 text-green-400 transition-colors duration-75 group-hover:text-neutral-300" />
                                </a>
                            ))}
                        </div>
                    </div>
                    <div>
                        <p className="text-neutral-500 text-xs">© {new Date().getFullYear()} Supervea, Inc.</p>
                    </div>
                </div>
                <div className="col-span-2 md:col-span-1 md:px-16">
                    <div className="grid grid-cols-2 gap-6 md:grid-cols-3 md:gap-3">
                        {footerSections.map((section) => (
                            <div className="space-y-3" key={section.title}>
                                <h3 className="font-medium text-white text-xs uppercase tracking-wider">
                                    {section.title}
                                </h3>
                                <ul className="space-y-2">
                                    {section.links.map((link) => (
                                        <li key={link.name}>
                                            <Link
                                                className="text-gray-400 text-xs transition-colors hover:text-white"
                                                href={link.href}
                                            >
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
