import PricingTable from "@/components/autumn/pricing-table";

const PricingTableSection = () => {
    return (
        <section className="border-b">
            <div className="relative mx-auto max-w-4xl border-r border-l bg-secondary p-8">
                <PricingTable />
            </div>
        </section>
    );
};

export default PricingTableSection;
