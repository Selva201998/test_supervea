"use client";

// import NumberFlow from "@number-flow/react";
// import { Briefcase, Building, CheckCircle2, Users } from "lucide-react";
// import { motion } from "motion/react";
// import { useState } from "react";
import PricingTable from "@/components/autumn/pricing-table";
import Container from "@/components/common/container";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import PageTitle from "@/components/common/page-title";
// import { Button, type ButtonVariant } from "@/components/ui/button";
// import {
//     Badge,
//     Body,
//     Card,
//     Description,
//     Header,
//     List,
//     ListItem,
//     MainPrice,
//     OriginalPrice,
//     Period,
//     Plan,
//     PlanName,
//     Price,
// } from "@/components/ui/pricing-card";
// import { cn } from "@/lib/utils";
import SectionBadge from "./section-badge";

// const plans = [
//     {
//         icon: <Users />,
//         description: "Best for individuals and professionals exploring AI productivity",
//         name: "Free",
//         price: "0",
//         priceYearly: "0",
//         variant: "outline",
//         features: [
//             "Unlimited AI Travel Planning",
//             "Voice Commands and Smart Reminders",
//             "Basic Task Management",
//             "Email Summaries and Quick Replies",
//             "Calendar Scheduling and Sync",
//             "Data Privacy with AES-256 Encryption",
//             "Mobile and Web Access",
//             "Foundational Integrations (Gmail, Calendar)",
//             "Free Forever — No Credit Card Required",
//         ],
//     },
//     {
//         icon: <Briefcase />,
//         description: "Ideal for small teams and growing businesses",
//         name: "Starter",
//         badge: "Popular",
//         price: "9",
//         priceYearly: "90",
//         original: "12",
//         period: "/month",
//         periodYearly: "/year",
//         variant: "default",
//         features: [
//             "All Free Plan Features",
//             "Advanced Scheduling and Email Drafting",
//             "Google Workspace, Shopify & Pipedrive Integrations",
//             "Priority Smart Task Management",
//             "Team Reminders and Coordination",
//             "Performance Dashboards",
//             "Cross-Platform Sync",
//             "Pause or Cancel Anytime",
//         ],
//     },
//     {
//         icon: <Building />,
//         name: "Professional",
//         description: "Designed for executives and teams needing complete AI automation",
//         price: "29",
//         priceYearly: "290",
//         original: "39",
//         period: "/month",
//         periodYearly: "/year",
//         variant: "outline",
//         features: [
//             "All Starter Plan Features",
//             "Enhanced Task Automation and Meal Planning",
//             "Full Email Management and Auto-Prioritization",
//             "AI-Powered Insights and Analytics",
//             "Integration with Gmail, Slack, Notion, JIRA, Power BI",
//             "Real-Time Collaboration and Delegation",
//             "Saves up to 5+ Hours Weekly",
//             "Enterprise-Grade Security",
//         ],
//     },
// ];

export default function Pricing() {
    // const [isYearly, setIsYearly] = useState(false);

    // const togglePricingPeriod = (value: string) => {
    //     setIsYearly(Number.parseInt(value, 10) === 1);
    // };

    return (
        <MaxWidthWrapper className="border-r border-l bg-secondary py-6 lg:py-16 dark:bg-background">
            <div className="flex flex-col items-center gap-3 text-center">
                <Container animation="fadeDown" className="mb-6" delay={0.3}>
                    <SectionBadge title="Pricing" />
                </Container>
            </div>
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-2xl space-y-6 text-center">
                    <PageTitle title="Pricing that Scales with You" />
                    <p className="text-muted-foreground">
                        Trusted by millions. We help teams all around the world explore the right options.
                    </p>
                </div>

                <PricingTable className="mt-10 mb-4" />

                {/* <div className="mt-6 mb-4">
                    <PricingSwitch onSwitch={togglePricingPeriod} />
                </div>
                <main className={cn("relative w-full overflow-hidden", "flex items-center justify-center p-4")}>
                    <MultiCards isYearly={isYearly} />
                </main> */}
            </div>
        </MaxWidthWrapper>
    );
}

// const MultiCards = ({ isYearly }: { isYearly: boolean }) => {
//     return (
//         <section className="grid gap-4 md:grid-cols-3">
//             {plans.map((plan) => (
//                 <Card className="md:min-w-[260px]" key={plan.name}>
//                     <Header>
//                         <Plan>
//                             <PlanName>
//                                 {plan.icon}
//                                 <span className="text-muted-foreground">{plan.name}</span>
//                             </PlanName>
//                             {plan.badge && <Badge>{plan.badge}</Badge>}
//                         </Plan>
//                         <Price>
//                             <MainPrice>
//                                 <span className="font-semibold text-4xl text-gray-900">
//                                     $
//                                     <NumberFlow
//                                         className="font-semibold text-4xl"
//                                         value={isYearly ? Number(plan.priceYearly) : Number(plan.price)}
//                                     />
//                                 </span>
//                             </MainPrice>
//                             <Period>{isYearly ? plan.periodYearly : plan.period}</Period>
//                             {plan.original && <OriginalPrice className="ml-auto">${plan.original}</OriginalPrice>}
//                         </Price>
//                         <Button
//                             className={cn("w-full font-semibold")}
//                             variant={plan.variant as ButtonVariant}
//                             // onClick={() => handleClick(plan.name)}
//                         >
//                             Get Started
//                         </Button>
//                     </Header>

//                     <Body>
//                         <Description>{plan.description}</Description>
//                         <List>
//                             {plan.features.map((item) => (
//                                 <ListItem key={item}>
//                                     <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-foreground" />
//                                     <span>{item}</span>
//                                 </ListItem>
//                             ))}
//                         </List>
//                     </Body>
//                 </Card>
//             ))}
//         </section>
//     );
// };

// const PricingSwitch = ({ onSwitch }: { onSwitch: (value: string) => void }) => {
//     const [selected, setSelected] = useState("0");

//     const handleSwitch = (value: string) => {
//         setSelected(value);
//         onSwitch(value);
//     };

//     return (
//         <div className="flex justify-center">
//             <div className="relative z-1 mx-auto flex w-fit rounded-full border border-gray-700 bg-neutral-900 p-1">
//                 <button
//                     className={cn(
//                         "relative z-1 h-10 w-fit rounded-full px-3 py-1 font-medium transition-colors sm:px-6 sm:py-2",
//                         selected === "0" ? "text-black" : "text-gray-200"
//                     )}
//                     onClick={() => handleSwitch("0")}
//                     type="button"
//                 >
//                     {selected === "0" && (
//                         <motion.span
//                             className="absolute top-0 left-0 h-10 w-full rounded-full border-4 border-background bg-background shadow-background shadow-sm"
//                             layoutId={"switch"}
//                             transition={{ type: "spring", stiffness: 500, damping: 30 }}
//                         />
//                     )}
//                     <span className="relative">Monthly</span>
//                 </button>

//                 <button
//                     className={cn(
//                         "relative z-1 h-10 w-fit flex-shrink-0 rounded-full px-3 py-1 font-medium transition-colors sm:px-6 sm:py-2",
//                         selected === "1" ? "text-black" : "text-gray-200"
//                     )}
//                     onClick={() => handleSwitch("1")}
//                     type="button"
//                 >
//                     {selected === "1" && (
//                         <motion.span
//                             className="absolute top-0 left-0 h-10 w-full rounded-full border-4 border-background bg-background shadow-background shadow-sm"
//                             layoutId={"switch"}
//                             transition={{ type: "spring", stiffness: 500, damping: 30 }}
//                         />
//                     )}
//                     <span className="relative flex items-center gap-2">
//                         Yearly
//                         <span
//                             className={`rounded-full ${selected !== "1" ? "bg-blue-50" : "bg-primary/10"} px-2 py-0.5 font-medium text-black text-xs`}
//                         >
//                             Save 20%
//                         </span>
//                     </span>
//                 </button>
//             </div>
//         </div>
//     );
// };
