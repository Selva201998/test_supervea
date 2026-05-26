import { ChatBubbleOvalLeftIcon } from "@/components/icons/heroicons-chat-bubble-oval-left";

const ContactHeroBlock = () => {
    return (
        <section className="border-b">
            <div className="mx-auto max-w-4xl border-r border-l px-4 py-6 lg:px-0 lg:py-8">
                <ChatBubbleOvalLeftIcon className="mx-auto h-10 w-10" />
                <h1 className="mt-4 text-center font-semibold text-4xl lg:text-4xl">Help us route your inquiry</h1>
                <p className="mt-2 mb-8 text-center text-neutral-500 leading-relaxed">
                    We'll get back to you within 24 hours
                </p>
            </div>
        </section>
    );
};

export default ContactHeroBlock;
