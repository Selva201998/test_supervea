import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const ContactForm = () => {
    return (
        <form action="" className="border px-4 py-12 lg:px-0 lg:py-24">
            <Card className="relative mx-auto max-w-lg overflow-hidden p-8 sm:p-16">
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
            </Card>
        </form>
    );
};

export default ContactForm;
