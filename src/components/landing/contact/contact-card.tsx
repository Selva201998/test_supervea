"use client";

import Link from "next/link";
import { ChevronRightIcon } from "@/components/icons/lucide-chevron-right";

type ContactCardProps = {
    title: string;
    email: string;
    phoneNo?: string;
};

const ContactCard = ({ title, email, phoneNo }: ContactCardProps) => {
    return (
        <div className="flex h-full flex-col justify-between p-8 sm:p-10">
            <div>
                <h2 className="font-semibold text-foreground text-lg">{title}</h2>
                <Link
                    className="mt-3 inline-block text-blue-600 text-lg hover:underline dark:text-blue-400"
                    href={`mailto:${email}`}
                >
                    {email}
                </Link>
                {phoneNo ? <p className="mt-3 text-muted-foreground text-sm">{phoneNo}</p> : null}
            </div>
            <Link
                className="mt-6 inline-flex items-center text-muted-foreground text-sm transition-colors hover:text-foreground"
                href={`mailto:${email}`}
            >
                <span>Email us</span>
                <ChevronRightIcon className="ml-2" height={16} width={16} />
            </Link>
        </div>
    );
};

export default ContactCard;
