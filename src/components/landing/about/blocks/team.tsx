import Image from "next/image";

type Member = {
    name: string;
    role: string;
    avatar: string;
};

const Team = () => {
    const members = [
        {
            name: "Méschac Irung",
            role: "Creator",
            avatar: "https://avatars.githubusercontent.com/u/47919550?v=4",
        },
        {
            name: "Théo Balick",
            role: "Frontend Dev",
            avatar: "https://avatars.githubusercontent.com/u/68236786?v=4",
        },
        {
            name: "Glodie Lukose",
            role: "Frontend Dev",
            avatar: "https://avatars.githubusercontent.com/u/99137927?v=4",
        },
        {
            name: "Bernard Ngandu",
            role: "Backend Dev",
            avatar: "https://avatars.githubusercontent.com/u/31113941?v=4",
        },
    ];
    return (
        <section className="border-b">
            <div className="mx-auto max-w-4xl border-r border-l px-8 py-8">
                <h2 className="mb-8 font-bold text-4xl md:mb-16 lg:text-3xl">Our team</h2>

                <div>
                    <SubTeam members={members} title="Leadership" />
                </div>

                <div className="mt-6">
                    <SubTeam members={members} title="Engineering" />
                </div>

                <div className="mt-6">
                    <SubTeam members={members} title="Marketing" />
                </div>
            </div>
        </section>
    );
};

const SubTeam = ({ title, members }: { title: string; members: Member[] }) => {
    return (
        <>
            <h3 className="mb-6 font-medium text-lg">{title}</h3>
            <div className="grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
                {members.map((member, index) => (
                    <div key={`${member.name}-${index}`}>
                        <div className="size-20 rounded-full border bg-background p-0.5 shadow shadow-zinc-950/5">
                            <Image
                                alt={member.name}
                                className="aspect-square rounded-full object-cover"
                                height="460"
                                loading="lazy"
                                src={member.avatar}
                                width="460"
                            />
                        </div>
                        <span className="mt-2 block text-sm">{member.name}</span>
                        <span className="block text-muted-foreground text-xs">{member.role}</span>
                    </div>
                ))}
            </div>
        </>
    );
};

export default Team;
