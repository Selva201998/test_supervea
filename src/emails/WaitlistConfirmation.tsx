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
        <Head />
        <Preview>You're officially on the Supervea waitlist 🎉</Preview>
        <Body className="bg-white my-auto mx-auto font-sans">
          <Container className="my-[40px] mx-auto p-[20px] max-w-[580px] border border-solid border-[#eaeaea] rounded">
            {/* Header */}
            <Section className="mb-[40px] text-left">
              <Text className="text-[21px] font-bold text-black m-0 tracking-tighter">
                Supervea
              </Text>
            </Section>

            <Section>
              <Text className="text-[18px] font-semibold mb-[20px]">
                Hi {name},
              </Text>

              <Text className="text-[15px] leading-[1.6] text-gray-700 mb-[4px]">
                You're officially on the Supervea waitlist 🎉
              </Text>

              <Text className="text-[15px] leading-[1.6] text-gray-700 mb-[24px]">
                Thanks for sharing your details and we're excited to have you
                early.
              </Text>

              {/* CTA Box */}
              <Section className="bg-[#f9f9f9] p-[32px] rounded-[8px] mb-[32px] border border-solid border-gray-100">
                <Text className="text-[15px] font-bold mb-[4px] m-0">
                  One quick step unlocks more:
                </Text>
                <Text className="text-[15px] text-gray-700 mt-[4px] mb-[20px]">
                  Sign-Up to activate your Supervea account.
                </Text>

                <Button
                  className="bg-black rounded-[5px] text-white text-[14px] font-semibold no-underline text-center px-[25px] py-[12px] inline-block mb-[24px]"
                  href={signUpUrl}
                >
                  Sign Up
                </Button>

                <Text className="text-[14px] leading-[1.6] text-gray-600 m-0 mb-[16px]">
                  Even while you're on the waitlist, creating your account puts
                  you first in line for access and lets us tailor Supervea to
                  how you actually work.
                </Text>

                <Text className="text-[14px] leading-[1.6] text-gray-600 m-0 mb-[16px]">
                  Once activated, you'll be ready to unlock features designed to
                  protect your time, cut through noise, and bring calm focus to
                  your workday, the moment we launch.
                </Text>

                <Text className="text-[14px] leading-[1.6] text-gray-600 m-0">
                  Supervea is built to feel less like another tool and more like
                  a reliable partner, quietly working across your email,
                  calendar, crm, projects, and chat to automate the routine and
                  keeps everything in sync.
                </Text>
              </Section>

              {/* Signature */}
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

              {/* Footer */}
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
