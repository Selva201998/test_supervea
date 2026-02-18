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
  Text,
  Tailwind,
} from "@react-email/components";
import * as React from "react";
import { Globe } from "lucide-react";

interface WaitlistConfirmationProps {
  name: string;
  signUpUrl: string;
}

export const WaitlistConfirmation: React.FC<WaitlistConfirmationProps> = ({
  name,
  signUpUrl,
}) => {
  return (
    <Html>
      <Tailwind>
        {/* Moving Head inside Tailwind fixes the "hover" and "media query" errors */}
        <Head />
        <Preview>Confirm your Supervea Account</Preview>
        <Body className="bg-white my-auto mx-auto font-sans">
          <Container className="my-[40px] mx-auto p-[20px] max-w-[580px] border border-solid border-[#eaeaea] rounded">
            {/* Header Logo: Top Left */}
            <Section className="mb-[40px] text-left">
              <Text className="text-[21px] font-bold text-black m-0 tracking-tighter">
                Supervea
              </Text>
            </Section>

            <Section>
              <Text className="text-[18px] font-semibold mb-[20px]">Hi {name},</Text>

              <Text className="text-[15px] leading-[1.6] text-gray-700 mb-[24px]">
                Welcome to Supervea.
              </Text>

              <Section className="bg-[#f9f9f9] p-[32px] rounded-[8px] mb-[32px] border border-solid border-gray-100 text-center">
                <Text className="text-[15px] font-semibold mb-[20px] m-0">
                  Please confirm your email address to activate your account:
                </Text>

                <Button
                  className="bg-black rounded-[5px] text-white text-[14px] font-semibold no-underline text-center px-[25px] py-[12px] inline-block mb-[24px] hover:bg-zinc-800"
                  href={signUpUrl}
                >
                  Confirm Email
                </Button>

                <Text className="text-[14px] leading-[1.6] text-gray-600 m-0 mb-[16px]">
                  Once confirmed, you’ll unlock features designed to protect
                  your time, reduce noise, and bring focus to your workday.
                </Text>

                <Text className="text-[14px] leading-[1.6] text-gray-600 m-0">
                  If you didn’t sign up for Supervea, you can safely ignore this
                  email.
                </Text>

                <Text className="text-[14px] leading-[1.6] text-gray-600 mt-[16px]">
                  Supervea is designed to feel less like a tool and more like a
                  reliable partner, working across your emails, calendars, CRM,
                  projects and chat, to automate the routine and keep everything
                  moving in sync.
                </Text>
              </Section>

              {/* Signature Area */}
              <Section className="mt-[40px] mb-[40px] text-left">
                <Text className="text-[15px] leading-[1.6] text-gray-700 m-0">
                  Best wishes,
                </Text>
                <Text className="text-[15px] font-bold text-black m-0">
                  Usha
                </Text>
                <Text className="text-[14px] text-gray-500 m-0">
                  Engineering Team, Supervea
                </Text>
              </Section>

              <Hr className="border-gray-200 my-[40px]" />

              {/* Attio-Style Footer */}
              <Section className="text-left">
                <Text className="text-[13px] leading-[20px] text-gray-400 m-0">
                  Supervea Inc.
                </Text>
                <Text className="text-[13px] leading-[20px] text-gray-400 m-0">
                  123 Innovation Way • San Francisco • United States • CA 94105
                </Text>
                <Text className="text-[13px] leading-[20px] text-gray-400 m-0">
                  © 2026 Supervea Inc. All rights reserved.
                </Text>

                <Section className="mt-[20px] mb-[24px]">
                  <table border={0} cellPadding="0" cellSpacing="0">
                    <tbody>
                      <tr>
                        <td className="pr-[16px]">
                          <Link
                            href="#"
                            className="text-gray-400 text-[18px] no-underline font-bold"
                          >
                            in
                          </Link>
                        </td>
                        <td>
                          <Link
                            href="#"
                            className="text-gray-400 text-[22px] no-underline font-bold"
                          >
                            🌐︎
                          </Link>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </Section>

                <Text className="text-[13px] text-gray-400 m-0">
                  <Link href="#" className="text-gray-400 no-underline">
                    Refer a friend
                  </Link>
                  <span className="text-gray-200 px-[6px]"> • </span>
                  <Link href="#" className="text-gray-400 no-underline">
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
