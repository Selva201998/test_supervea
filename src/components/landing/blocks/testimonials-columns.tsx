"use client";
import { motion } from "motion/react";
import Image from "next/image";
import { Fragment } from "react";

export const TestimonialsColumn = (props: {
    className?: string;
    testimonials: { text: string; image: string; name: string; role: string }[];
    duration?: number;
}) => {
    return (
        <div className={props.className}>
            <motion.div
                animate={{
                    translateY: "-50%",
                }}
                className="flex flex-col gap-6 bg-background pb-6"
                transition={{
                    duration: props.duration || 10,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                    repeatType: "loop",
                }}
            >
                {[
                    ...new Array(2).fill(0).map((_, index) => (
                        <Fragment key={`${`${index}testimonial`}`}>
                            {props.testimonials.map(({ text, image, name, role }, i) => (
                                <div
                                    className="w-full max-w-xs rounded-3xl border p-10 shadow-lg shadow-primary/10"
                                    key={`${`${i}testimonial`}`}
                                >
                                    <div>{text}</div>
                                    <div className="mt-5 flex items-center gap-2">
                                        <Image
                                            alt={name}
                                            className="h-10 w-10 rounded-full"
                                            height={40}
                                            src={image}
                                            width={40}
                                        />
                                        <div className="flex flex-col">
                                            <div className="font-medium leading-5 tracking-tight">{name}</div>
                                            <div className="leading-5 tracking-tight opacity-60">{role}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Fragment>
                    )),
                ]}
            </motion.div>
        </div>
    );
};
