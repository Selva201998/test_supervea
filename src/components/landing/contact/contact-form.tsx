import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const ContactForm = () => {
    return (
        <form
            action=""
            className="relative mx-auto max-w-4xl overflow-hidden border-r border-l bg-gradient-to-b from-muted/50 to-background"
        >
            <div className="relative z-1 mx-auto max-w-lg overflow-hidden border-r border-l bg-background p-8 sm:p-16">
                <h3 className="font-semibold text-xl">Let's get you to the right place</h3>
                <p className="text-muted-foreground text-sm">
                    Reach out to our sales team! We're eager to learn more about how you plan to use our application.
                </p>

                <div className="mt-12 space-y-6 [&>*]:space-y-3 [&>div>label]:block">
                    <div>
                        <Label className="space-y-2" htmlFor="name">
                            Full name
                        </Label>
                        <Input id="name" required type="text" />
                    </div>
                    <div>
                        <Label className="space-y-2" htmlFor="email">
                            Work Email
                        </Label>
                        <Input id="email" required type="email" />
                    </div>
                    <div>
                        <Label className="space-y-2" htmlFor="country">
                            Country/Region
                        </Label>
                        <Select>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select a country" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">DR Congo</SelectItem>
                                <SelectItem value="2">United States</SelectItem>
                                <SelectItem value="3">France</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label className="space-y-2" htmlFor="website">
                            Company Website
                        </Label>
                        <Input id="website" type="url" />
                    </div>
                    <div>
                        <Label className="space-y-2" htmlFor="msg">
                            Message
                        </Label>
                        <Textarea id="msg" rows={3} />
                    </div>
                    <Button>Submit</Button>
                </div>
                <BorderBeam duration={8} size={100} />
            </div>
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-muted/50 to-background">
                <AnimatedGridPattern
                    className={cn(
                        "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
                        "inset-x-0 inset-y-0"
                    )}
                    height={70}
                    maxOpacity={0.1}
                    width={70}
                />
            </div>
        </form>
    );
};

export default ContactForm;
