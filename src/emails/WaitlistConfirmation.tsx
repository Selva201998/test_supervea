import {
    Body,
    Button,
    Container,
    Head,
    Hr,
    Html,
    Link,
    Preview,
    Section,
    Tailwind,
    Text,
} from "@react-email/components";
import type * as React from "react";

interface WaitlistConfirmationProps {
    name: string;
    signUpUrl: string;
}
const isDisabled = true;
export const WaitlistConfirmation: React.FC<WaitlistConfirmationProps> = ({ name, signUpUrl }) => {
    return (
        <Html>
            <Tailwind>
                <Head />
                <Preview>You're officially on the Supervea waitlist 🎉</Preview>
                <Body className="mx-auto my-auto bg-white font-sans">
                    <Container className="mx-auto my-[40px] max-w-[580px] rounded border border-[#eaeaea] border-solid p-[20px]">
                        {/* Header */}
                        <Section className="mb-[40px] text-left">
                            <Text className="m-0 font-bold text-[21px] text-black tracking-tighter">Supervea</Text>
                        </Section>

                        <Section>
                            <Text className="mb-[20px] font-semibold text-[18px]">Hi {name},</Text>

                            <Text className="mb-[4px] text-[15px] text-gray-700 leading-[1.6]">
                                You're officially on the Supervea waitlist 🎉
                            </Text>

                            <Text className="mb-[24px] text-[15px] text-gray-700 leading-[1.6]">
                                Thanks for sharing your details and we're excited to have you early.
                            </Text>

                            {/* CTA Box */}
                            <Section className="mb-[32px] rounded-[8px] border border-gray-100 border-solid bg-[#f9f9f9] p-[32px]">
                                <Text className="m-0 mb-[4px] font-bold text-[15px]">One quick step unlocks more:</Text>
                                <Text className="mt-[4px] mb-[20px] text-[15px] text-gray-700">
                                    Sign-Up to activate your Supervea account.
                                </Text>

                                {isDisabled ? (
                                    <span
                                        aria-disabled="true"
                                        className="mb-[24px] inline-block cursor-not-allowed select-none rounded-[5px] bg-neutral-200 px-[25px] py-[12px] text-center font-semibold text-[14px] text-neutral-400"
                                        title="Coming soon"
                                    >
                                        Sign Up
                                    </span>
                                ) : (
                                    <Button
                                        className="mb-[24px] inline-block rounded-[5px] bg-black px-[25px] py-[12px] text-center font-semibold text-[14px] text-white no-underline"
                                        href={signUpUrl}
                                    >
                                        Sign Up
                                    </Button>
                                )}

                                <Text className="m-0 mb-[16px] text-[14px] text-gray-600 leading-[1.6]">
                                    Even while you're on the waitlist, creating your account puts you first in line for
                                    access and lets us tailor Supervea to how you actually work.
                                </Text>

                                <Text className="m-0 mb-[16px] text-[14px] text-gray-600 leading-[1.6]">
                                    Once activated, you'll be ready to unlock features designed to protect your time,
                                    cut through noise, and bring calm focus to your workday, the moment we launch.
                                </Text>

                                <Text className="m-0 text-[14px] text-gray-600 leading-[1.6]">
                                    Supervea is built to feel less like another tool and more like a reliable partner,
                                    quietly working across your email, calendar, crm, projects, and chat to automate the
                                    routine and keeps everything in sync.
                                </Text>
                            </Section>

                            {/* Signature */}
                            <Section className="mt-[40px] mb-[40px] text-left">
                                <Text className="m-0 text-[15px] text-gray-700 leading-[1.6]">Best wishes,</Text>
                                <Text className="m-0 font-bold text-[15px] text-black">Usha</Text>
                                <Text className="m-0 text-[14px] text-gray-500">Engineering Team, Supervea</Text>
                            </Section>

                            <Hr className="my-[40px] border-gray-200" />

                            {/* Footer */}
                            <Section className="text-left">
                                <Text className="m-0 text-[13px] text-gray-400 leading-[20px]">Supervea Inc.</Text>
                                <Text className="m-0 text-[13px] text-gray-400 leading-[20px]">
                                    123 Innovation Way • San Francisco • United States • CA 94105
                                </Text>
                                <Text className="m-0 text-[13px] text-gray-400 leading-[20px]">
                                    © 2026 Supervea Inc. All rights reserved.
                                </Text>

                                <Text className="m-0 text-[13px] text-gray-400">
                                    <Link className="text-gray-400 no-underline" href="#">
                                        Refer a friend
                                    </Link>
                                    <span className="px-[6px] text-gray-200"> • </span>
                                    <Link className="text-gray-400 no-underline" href="#">
                                        Privacy policy
                                    </Link>
                                </Text>
                            </Section>
                        </Section>
                    </Container>
                </Body>
            </Tailwind>
        </Html>
    );
};

export default WaitlistConfirmation;
