import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const ContactForm = () => {
    return (
        <form
            action=""
            className="relative mx-auto max-w-4xl overflow-hidden border-r border-l bg-gradient-to-b from-muted/40 to-background px-6 py-12 lg:py-16"
        >
            <div
                aria-hidden
                className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,var(--color-foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-foreground)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]"
            />
            <div className="relative z-1 mx-auto max-w-lg overflow-hidden rounded-xl border bg-background p-8 shadow-sm sm:p-10">
                <h3 className="font-semibold text-foreground text-xl tracking-tight">
                    Let's get you to the right place
                </h3>
                <p className="mt-2 text-muted-foreground text-sm">
                    Reach out to our sales team! We're eager to learn more about how you plan to use our application.
                </p>

                <div className="mt-8 space-y-5 [&>div>label]:mb-2 [&>div>label]:block">
                    <div>
                        <Label htmlFor="name">Full name</Label>
                        <Input id="name" required type="text" />
                    </div>
                    <div>
                        <Label htmlFor="email">Work Email</Label>
                        <Input id="email" required type="email" />
                    </div>
                    <div>
                        <Label htmlFor="country">Country/Region</Label>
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
                        <Label htmlFor="website">Company Website</Label>
                        <Input id="website" type="url" />
                    </div>
                    <div>
                        <Label htmlFor="msg">Message</Label>
                        <Textarea id="msg" rows={4} />
                    </div>
                    <Button className="w-full" type="submit">
                        Submit
                    </Button>
                </div>
                <BorderBeam duration={8} size={100} />
            </div>
        </form>
    );
};

export default ContactForm;
