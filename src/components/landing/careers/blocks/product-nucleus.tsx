import { DottedMap } from "@/components/ui/dotted-map";

const markers = [
    {
        lat: 40.7128,
        lng: -74.006,
        size: 0.3,
    }, // New York
    {
        lat: 34.0522,
        lng: -118.2437,
        size: 0.3,
    }, // Los Angeles
    {
        lat: 51.5074,
        lng: -0.1278,
        size: 0.3,
    }, // London
    {
        lat: -33.8688,
        lng: 151.2093,
        size: 0.3,
    }, // Sydney
    {
        lat: 48.8566,
        lng: 2.3522,
        size: 0.3,
    }, // Paris
    {
        lat: 35.6762,
        lng: 139.6503,
        size: 0.3,
    }, // Tokyo
    {
        lat: 55.7558,
        lng: 37.6176,
        size: 0.3,
    }, // Moscow
    {
        lat: 39.9042,
        lng: 116.4074,
        size: 0.3,
    }, // Beijing
    {
        lat: 28.6139,
        lng: 77.209,
        size: 0.3,
    }, // New Delhi
    {
        lat: -23.5505,
        lng: -46.6333,
        size: 0.3,
    }, // São Paulo
    {
        lat: 1.3521,
        lng: 103.8198,
        size: 0.3,
    }, // Singapore
    {
        lat: 25.2048,
        lng: 55.2708,
        size: 0.3,
    }, // Dubai
    {
        lat: 52.52,
        lng: 13.405,
        size: 0.3,
    }, // Berlin
    {
        lat: 19.4326,
        lng: -99.1332,
        size: 0.3,
    }, // Mexico City
    {
        lat: -26.2041,
        lng: 28.0473,
        size: 0.3,
    }, // Johannesburg
];

const ProductNucleusSection = () => {
    return (
        <section className="border-b">
            {/* <DotPattern className="opacity-50 bg-[#F4F3F3] z-0" /> */}
            <div className="mx-auto max-w-4xl border-r border-l px-8">
                <div className="relative h-[300px] w-full overflow-hidden rounded-lg">
                    <div className="absolute inset-0 bg-radial from-transparent to-80% to-background" />
                    <DottedMap markers={markers} style={{ background: "transparent" }} />
                </div>
                <div className="py-8">
                    <h1 className="text-xl leading-relaxed lg:text-xl">Our Product Nucleus</h1>
                    <p className="mt-4 text-muted-foreground">
                        Supervea’s AI Executive Assistant transforms professional life by enabling effortless
                        delegation, proactive support, and streamlined travel management. Whether it’s resolving
                        calendar conflicts, drafting key communications, or adjusting your travel plan mid-flight,
                        Supervea operates with the awareness and adaptability of a top-tier assistant, without ever
                        slowing down. Users gain back time, reduce decision fatigue, and unlock mental space to lead and
                        execute at the highest level.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ProductNucleusSection;
