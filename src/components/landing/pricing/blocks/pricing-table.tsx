import PricingTable from "@/components/autumn/pricing-table";

const PricingTableSection = () => {
    return (
        <section className="border-b">
            <div className="relative mx-auto max-w-4xl border-r border-l bg-[#efefef] p-8">
                {process.env.AUTUMN_SECRET_KEY ? (
                    <PricingTable />
                ) : (
                    <p className="text-muted-foreground">Autumn not configured.</p>
                )}
            </div>
        </section>
    );
};

export default PricingTableSection;
