import Image from "next/image";

const Hero = () => {
    return (
        <section className="">
            <div className="mx-auto max-w-4xl border-r border-l px-8">
                <div>
                    <h2 className="my-8 font-bold text-3xl lg:text-4xl">We Believe Your Time Should Be Yours.</h2>
                    <p className="mb-8 text-muted-foreground">
                        Designed from lived experience, Supervea helps humans reclaim their time to lead with clarity.
                        It proactively resolves calendar conflicts, drafts key communications, handles travel logistics
                        and anticipates the next move, like a bar-raising assistant, minus the overhead. No noise. No
                        busywork. Just flow.
                    </p>
                </div>
                <div
                    className="relative aspect-[16/9] w-full"
                    style={{
                        maskImage: "linear-gradient(#000 60%, transparent 100%)",
                    }}
                >
                    <Image
                        alt="team image"
                        className="rounded rounded-(--radius) object-cover"
                        fill={true}
                        loading="lazy"
                        src="https://plus.unsplash.com/premium_photo-1719610047115-4a8c7db9a975"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
