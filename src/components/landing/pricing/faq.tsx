"use client";
import { useState } from "react";
import { ChevronDownIcon } from "@/components/ui/chevron-down";

const FAQ = ({ question, answer }: { question: string; answer: string }) => {
    const [showAnswer, setShowAnswer] = useState(false);
    return (
        <div className="border-b py-4">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold">{question}</h3>
                <ChevronDownIcon
                    className={`ml-2 h-4 w-4 cursor-pointer transition-transform duration-300 ease-in-out ${
                        showAnswer ? "rotate-180" : ""
                    }`}
                    onClick={() => setShowAnswer(!showAnswer)}
                />
            </div>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${showAnswer ? "h-16" : "h-0"}`}>
                <p className="mt-2 text-gray-500">{answer}</p>
            </div>
        </div>
    );
};

export default FAQ;
