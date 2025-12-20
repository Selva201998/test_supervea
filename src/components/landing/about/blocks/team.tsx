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
            <div className="mx-auto max-w-4xl border-r border-l px-8 py-8">
                <h2 className="mb-4 font-bold text-4xl md:mb-8 lg:text-3xl">Our Team</h2>
                <div className="mb-8">
                    <p className="mb-4 text-muted-foreground">
                        We are a globally distributed team of engineers, researchers, designers, and strategists based
                        across London, California, Washington, India, Germany, South Africa and Canada. Together, we are
                        building an AI-native virtual executive assistant product that is engineered to elevate how
                        users analyse information, make decisions, and create value.
                    </p>

                    <p className="mb-4 text-muted-foreground">
                        Our collective expertise combines advanced academic backgrounds in computer science, electrical
                        engineering, data science, and business administration with industry-proven experience at
                        leading organisations including Amazon Web Services, Uber, Fox Corporation, PwC, Deloitte, TCS,
                        Cognizant, Zensar, British Telecom, and Vodafone. This diverse foundation enables us to design
                        and deploy highly scalable systems while maintaining commercial and user-centric focus.
                    </p>

                    <p className="mb-4 text-muted-foreground">
                        We bring deep engineering capability across full-stack development, backend systems, cloud
                        architecture, and modern frontend engineering. Our team works proficiently across Python,
                        JavaScript/TypeScript, Java, C#, and frameworks such as React, Next.js, Angular, Node.js,
                        FastAPI, Django, .NET, and Spring Boot. With strong cloud and DevOps expertise—spanning AWS,
                        GCP, Docker, Kubernetes, and CI/CD, we build robust and high-performance software from the
                        ground up.
                    </p>

                    <p className="mb-4 text-muted-foreground">
                        Our AI/ML strengths include NLP, RAG systems, transformer-based models, computer vision, and
                        end-to-end evaluation pipelines. Team members have developed and deployed research-grade and
                        production-ready solutions using PyTorch, TensorFlow, LangChain, Chroma, and other modern AI
                        tooling to solve real-world problems in healthcare, automation, and digital platforms.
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
