import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";

interface WaitlistConfirmationProps {
  name: string;
  signUpUrl: string;
}

export const WaitlistConfirmation = ({
  name,
  signUpUrl,
}: WaitlistConfirmationProps) => {
  return (
    <Html>
      <Head />
      <Preview>You're officially on the Supervea waitlist!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={section}>
            <Row>
              <Text style={heading}>Hi {name},</Text>
            </Row>

            <Row>
              <Text style={paragraph}>
                You're officially on the Supervea waitlist 🎉
              </Text>
            </Row>

            <Row>
              <Text style={paragraph}>
                Thanks for sharing your details and we're excited to have you
                early.
              </Text>
            </Row>

            <Hr style={hr} />

            <Row>
              <Section style={highlightBox}>
                <Text style={highlightHeading}>
                  One quick step unlocks more:
                </Text>
                <Text style={paragraph}>
                  Sign-Up to activate your Supervea account.
                </Text>
                <Row>
                  <Button style={button} href={signUpUrl}>
                    Sign Up
                  </Button>
                </Row>
              </Section>
            </Row>

            <Hr style={hr} />

            <Row>
              <Text style={paragraph}>
                Even while you're on the waitlist, creating your account puts
                you first in line for access and lets us tailor Supervea to how
                you actually work.
              </Text>
            </Row>

            <Row>
              <Text style={paragraph}>
                Once activated, you'll be ready to unlock features designed to
                protect your time, cut through noise, and bring calm focus to
                your workday, the moment we launch.
              </Text>
            </Row>

            <Row>
              <Text style={paragraph}>
                Supervea is built to feel less like another tool and more like a
                reliable partner, quietly working across your email, calendar,
                crm, projects, and chat to automate the routine and keeps
                everything in sync.
              </Text>
            </Row>

            <Row>
              <Text style={footer}>
                If you didn't request to join the Supervea waitlist, you can
                safely ignore this email.
              </Text>
            </Row>
            <Row style={{ marginTop: "24px" }}>
              <Text style={paragraph}>
                Best wishes,
                <br />
                <strong>Usha</strong>
                <br />
                Engineering Team, Supervea
              </Text>
            </Row>

            {/* P.S. Note */}
            <Row style={{ marginTop: "16px" }}>
              <Text
                style={{
                  ...paragraph,
                  fontSize: "14px",
                  color: "#666666",
                  fontStyle: "italic",
                }}
              >
                <strong>P.S.</strong> Most early users love our Daily Briefing,
                it’s a simple way to stay ahead without staying busy.
              </Text>
            </Row>

            <Hr style={hr} />
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

// Styles
const main = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  lineHeight: "1.6",
  color: "#333",
};

const container = {
  maxWidth: "600px",
  margin: "0 auto",
  padding: "20px",
};

const section = {
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  padding: "40px 30px",
};

const heading = {
  color: "#1a1a1a",
  fontSize: "24px",
  fontWeight: "600" as const,
  marginBottom: "20px",
  margin: "0 0 20px 0",
};

const paragraph = {
  color: "#4a4a4a",
  fontSize: "16px",
  marginBottom: "20px",
  margin: "0 0 20px 0",
};

const highlightBox = {
  backgroundColor: "#f8f9fa",
  borderLeft: "4px solid #007bff",
  padding: "20px",
  margin: "30px 0",
  borderRadius: "4px",
};

const highlightHeading = {
  color: "#1a1a1a",
  fontSize: "16px",
  fontWeight: "600" as const,
  marginBottom: "15px",
  margin: "0 0 15px 0",
};

const button = {
  display: "inline-block" as const,
  backgroundColor: "#007bff",
  color: "#ffffff",
  textDecoration: "none",
  padding: "12px 30px",
  borderRadius: "6px",
  fontWeight: "600" as const,
  fontSize: "16px",
  textAlign: "center" as const,
};

const hr = {
  borderColor: "#e0e0e0",
  margin: "30px 0",
};

const footer = {
  color: "#888",
  fontSize: "14px",
  marginTop: "40px",
  paddingTop: "20px",
  borderTop: "1px solid #e0e0e0",
  margin: "40px 0 0 0",
};

export default WaitlistConfirmation;
