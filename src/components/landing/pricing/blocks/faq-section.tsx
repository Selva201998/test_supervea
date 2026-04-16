import FAQ from "../faq";

const FAQs = [
    {
        question: "Can I cancel my subscription anytime?",
        answer: "Yes, you can cancel whenever you want. Your account will stay active until the end of your billing cycle, and you won’t be charged again.",
    },
    {
        question: "Do you offer a free trial?",
        answer: "We offer a free-forever plan. Every new user is defaulted to the free plan so you can explore the platform and see how it fits your workflow and have an option to upgrade.",
    },
    {
        question: "What happens if I upgrade or downgrade my plan?",
        answer: "It’s instant. You can change your plan at any time and we’ll adjust the billing automatically based on the remaining days in your cycle.",
    },
    {
        question: "Do I need to install anything to use Supervea?",
        answer: "No setup required. Supervea works right from your browser and integrates with your existing tools in just a few clicks.",
    },
    {
        question: "Is my data secure and private?",
        answer: "Absolutely. All your data is encrypted, and we never share or sell your information. You stay in full control at all times.",
    },
    {
        question: "What type of support do I get?",
        answer: "Every plan includes access to our support team. Higher-tier plans come with priority response time and hands-on onboarding.",
    },
    {
        question: "Are there any hidden fees or extra charges?",
        answer: "No hidden costs. What you see on the pricing page is exactly what you pay.",
    },
    {
        question: "Can I use Supervea for my team?",
        answer: "Yes. If you’re working with a team, we offer shared workspace features and a tier designed for multiple users.",
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit and debit cards. Additional payment options may be added soon.",
    },
    {
        question: "Does Supervea work with my existing apps?",
        answer: "Yes, Supervea integrates with common tools like your calendar, email, notes, and project management systems so everything runs smoothly.",
    },
];

const FAQSection = () => {
    return (
        <section className="border-b">
            <div className="relative mx-auto max-w-4xl border-r border-l p-8">
                <h2 className="font-bold text-2xl">FAQ</h2>
                <p className="text-gray-500">Answers to common questions about our products and services.</p>
                <div className="mt-8">
                    {FAQs.map((faq) => (
                        <FAQ answer={faq.answer} key={faq.question} question={faq.question} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
