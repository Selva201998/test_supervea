import { TestimonialsColumn } from "../../blocks/testimonials-columns";

const FIRST_COLUMN_TESTIMONIALS = 3;
const SECOND_COLUMN_TESTIMONIALS = 6;
const THIRD_COLUMN_TESTIMONIALS = 9;

const testimonials = [
    {
        text: "The culture here is incredibly collaborative. Everyone—from leadership to engineers—works with a sense of ownership and respect.",
        image: "https://randomuser.me/api/portraits/women/1.jpg",
        name: "Aarushi Mehta",
        role: "Founding Engineer",
    },
    {
        text: "The leadership truly invests in people. The learning curve is steep in the best way—you're constantly building meaningful things.",
        image: "https://randomuser.me/api/portraits/men/2.jpg",
        name: "Raghav Verma",
        role: "AI Engineer",
    },
    {
        text: "Work-life balance is taken seriously. Flexible hours and trust from the team make it easy to do great work without burning out.",
        image: "https://randomuser.me/api/portraits/women/3.jpg",
        name: "Nisha Kapoor",
        role: "DevOps Engineer",
    },
    {
        text: "Transparency is one of our strongest values. Everyone knows the vision, the goals, and how their work directly impacts the company.",
        image: "https://randomuser.me/api/portraits/men/4.jpg",
        name: "Arjun Rao",
        role: "CEO",
    },
    {
        text: "Innovation is celebrated here. You’re encouraged to experiment, break things, learn fast, and push boundaries every day.",
        image: "https://randomuser.me/api/portraits/women/5.jpg",
        name: "Meera Choudhary",
        role: "AI Engineer",
    },
    {
        text: "Mentorship is a huge part of the culture. Senior engineers genuinely take time to help you grow, and it accelerates your progress.",
        image: "https://randomuser.me/api/portraits/women/6.jpg",
        name: "Sara Banerjee",
        role: "Founding Engineer",
    },
    {
        text: "The perks are genuinely thoughtful—wellness benefits, flexible schedules, and an environment that keeps you energized.",
        image: "https://randomuser.me/api/portraits/men/7.jpg",
        name: "Karan Malhotra",
        role: "DevOps Engineer",
    },
    {
        text: "This is a place where your work is recognized and appreciated. We celebrate wins as a team, and it keeps morale high.",
        image: "https://randomuser.me/api/portraits/women/8.jpg",
        name: "Anaya Singh",
        role: "CFO",
    },
    {
        text: "The pace is fast, but in a way that sharpens your skills. You get autonomy, impact, and the opportunity to solve real problems.",
        image: "https://randomuser.me/api/portraits/men/9.jpg",
        name: "Vikram Nair",
        role: "AI Engineer",
    },
];

const firstColumn = testimonials.slice(0, FIRST_COLUMN_TESTIMONIALS);
const secondColumn = testimonials.slice(FIRST_COLUMN_TESTIMONIALS, SECOND_COLUMN_TESTIMONIALS);
const thirdColumn = testimonials.slice(SECOND_COLUMN_TESTIMONIALS, THIRD_COLUMN_TESTIMONIALS);

const TestimonialsSection = () => {
    return (
        <section className="border-b bg-background">
            {/* <section className="relative my-20 bg-background"> */}
            <div className="container z-10 mx-auto max-w-4xl border-r border-l">
                <div className="flex max-h-[600px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
                    <TestimonialsColumn className="text-xs" duration={15} testimonials={firstColumn} />
                    <TestimonialsColumn className="hidden text-xs md:block" duration={19} testimonials={secondColumn} />
                    <TestimonialsColumn className="hidden text-xs lg:block" duration={17} testimonials={thirdColumn} />
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
