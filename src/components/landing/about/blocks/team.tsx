// import Image from "next/image";

// type Member = {
//     name: string;
//     role: string;
//     avatar: string;
// };

const Team = () => {
    // const members = [
    //     {
    //         name: "Méschac Irung",
    //         role: "Creator",
    //         avatar: "https://avatars.githubusercontent.com/u/47919550?v=4",
    //     },
    //     {
    //         name: "Théo Balick",
    //         role: "Frontend Dev",
    //         avatar: "https://avatars.githubusercontent.com/u/68236786?v=4",
    //     },
    //     {
    //         name: "Glodie Lukose",
    //         role: "Frontend Dev",
    //         avatar: "https://avatars.githubusercontent.com/u/99137927?v=4",
    //     },
    //     {
    //         name: "Bernard Ngandu",
    //         role: "Backend Dev",
    //         avatar: "https://avatars.githubusercontent.com/u/31113941?v=4",
    //     },
    // ];
    return (
        <section className="border-b">
            <div className="mx-auto max-w-6xl border-r border-l px-6 py-6 lg:px-10 lg:py-8">
                <h2 className="mb-6 font-bold text-3xl lg:text-4xl">Our Team</h2>
                <div>
                    <p className="mb-4 text-muted-foreground">
                        We are a globally distributed team of engineers, researchers, designers, and operators based
                        across London, US - California, India, Germany, South Africa, and Canada. Together, we are
                        building an AI native Workflow Intelligence platform designed to improve how people and
                        organisations operate, coordinate work, and execute at scale.
                    </p>

                    <p className="mb-4 text-muted-foreground">
                        Our collective experience spans cloud infrastructure, AI systems, enterprise software,
                        workflow automation, product design, and operational systems engineering. Team members have
                        contributed to leading organisations including Amazon Web Services, Uber, Fox Corporation,
                        PwC, Deloitte, TCS, Cognizant, Zensar, British Telecom, and Vodafone. We combine deep
                        technical expertise with practical operational experience to build systems that are scalable,
                        reliable, and designed around real world workflows.
                    </p>

                    <p className="mb-4 text-muted-foreground">
                        Our engineering capabilities span backend systems, cloud infrastructure, frontend
                        engineering, workflow orchestration, distributed systems, and modern AI development across
                        technologies including Python, JavaScript, TypeScript, Java, React, Next.js, Node.js,
                        FastAPI, Django, .NET, Kubernetes, AWS, and GCP.
                    </p>

                    <p className="mb-4 text-muted-foreground">
                        Our AI expertise includes natural language systems, intelligent workflow orchestration,
                        retrieval systems, transformer based architectures, evaluation pipelines, and production
                        grade AI deployment. We are building Supervea for a future where intelligent systems reduce
                        operational complexity instead of adding to it.
                    </p>
                </div>

                {/* <div>
                    <SubTeam members={members} title="Leadership" />
                </div>

                <div className="mt-6">
                    <SubTeam members={members} title="Engineering" />
                </div>

                <div className="mt-6">
                    <SubTeam members={members} title="Marketing" />
                </div> */}
            </div>
        </section>
    );
};

// const SubTeam = ({ title, members }: { title: string; members: Member[] }) => {
//     return (
//         <>
//             <h3 className="mb-6 font-medium text-lg">{title}</h3>
//             <div className="grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
//                 {members.map((member, index) => (
//                     <div key={`${member.name}-${index}`}>
//                         <div className="size-20 rounded-full border bg-background p-0.5 shadow shadow-zinc-950/5">
//                             <Image
//                                 alt={member.name}
//                                 className="aspect-square rounded-full object-cover"
//                                 height="460"
//                                 loading="lazy"
//                                 src={member.avatar}
//                                 width="460"
//                             />
//                         </div>
//                         <span className="mt-2 block text-sm">{member.name}</span>
//                         <span className="block text-muted-foreground text-xs">{member.role}</span>
//                     </div>
//                 ))}
//             </div>
//         </>
//     );
// };

export default Team;
