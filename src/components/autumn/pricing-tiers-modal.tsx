import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface PricingTiersModalProps {
    onOpenChange: (open: boolean) => void;
    open: boolean;
}

const FRACTION_DIGITS = 5;

const creditPricingTiers = [
    { from: 0, to: 1000, price: 0.044 },
    { from: 1000, to: 1500, price: 0.0424 },
    { from: 1500, to: 2000, price: 0.0416 },
    { from: 2000, to: 5000, price: 0.0408 },
    { from: 5000, to: 10_000, price: 0.039_92 },
    { from: 10_000, to: 15_000, price: 0.0384 },
    { from: 15_000, to: 25_000, price: 0.0368 },
    { from: 25_000, to: "∞", price: 0.0312 },
];

const seatPricingTiers = [
    { from: 1, to: 10, price: 0.5 },
    { from: 10, to: 20, price: 0.45 },
    { from: 20, to: "∞", price: 0.4 },
];

export default function PricingTiersModal({ open, onOpenChange }: PricingTiersModalProps) {
    return (
        <Dialog onOpenChange={onOpenChange} open={open}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Pricing Tiers</DialogTitle>
                </DialogHeader>

                <div className="space-y-8">
                    <section className="space-y-3">
                        <h3 className="font-semibold text-lg">Credit price per month</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>From</TableHead>
                                    <TableHead>To</TableHead>
                                    <TableHead className="text-right">Price (USD)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {creditPricingTiers.map((tier) => (
                                    <TableRow key={tier.price}>
                                        <TableCell>{tier.from}</TableCell>
                                        <TableCell>{tier.to}</TableCell>
                                        <TableCell className="text-right">
                                            {tier.price.toFixed(FRACTION_DIGITS)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </section>

                    <section className="space-y-3">
                        <h3 className="font-semibold text-lg">Seat price per month</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>From</TableHead>
                                    <TableHead>To</TableHead>
                                    <TableHead className="text-right">Price (USD / seat)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {seatPricingTiers.map((tier) => (
                                    <TableRow key={tier.price}>
                                        <TableCell>{tier.from}</TableCell>
                                        <TableCell>{tier.to}</TableCell>
                                        <TableCell className="text-right">{tier.price.toFixed(2)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </section>
                </div>
            </DialogContent>
        </Dialog>
    );
}
