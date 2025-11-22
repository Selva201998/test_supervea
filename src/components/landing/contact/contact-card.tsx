"use client";

import Link from "next/link";

type ContactCardProps = {
    title: string;
    email: string;
    phoneNo: string;
};

const ContactCard = ({ title, email, phoneNo }: ContactCardProps) => {
    return (
        <div className="flex flex-col justify-between space-y-8 p-6 sm:p-12">
            <div>
                <h2 className="mb-3 font-semibold text-lg">{title}</h2>
                <Link className="text-blue-600 text-lg hover:underline dark:text-blue-400" href={`mailto:${email}`}>
                    {email}
                </Link>
                <p className="mt-3 text-sm">{phoneNo}</p>
            </div>
        </div>
    );
};

export default ContactCard;
