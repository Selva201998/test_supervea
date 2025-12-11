import { Facebook } from "@/components/icons/facebook";
import { Github } from "@/components/icons/github";
import Gmail from "@/components/icons/gmail";
import GoogleCalendar from "@/components/icons/google-calendar";
import HubSpot from "@/components/icons/hubspot";
import JIRA from "@/components/icons/jira";
import { Microsoft } from "@/components/icons/microsoft";
import Notion from "@/components/icons/notion";
import { OpenAI } from "@/components/icons/openai";
import Salesforce from "@/components/icons/salesforce";
import Shopify from "@/components/icons/shopify";
import Slack from "@/components/icons/slack";
import ProductsList, { type Product } from "../../products";

const PRIMARY_PRODUCTS: Product[] = [
    {
        name: "Jira",
        component: () => <JIRA />,
        size: "w-[50px]",
    },
    {
        name: "Gmail",
        component: Gmail,
        size: "w-[70px]",
    },
    {
        name: "Google Calendar",
        component: () => <GoogleCalendar />,
        size: "w-[50px]",
    },
    {
        name: "Salesforce",
        component: () => <Salesforce />,
        size: "w-[80px]",
    },
    {
        name: "Slack",
        component: () => <Slack />,
        size: "w-[50px]",
    },
    {
        name: "Microsoft",
        component: () => <Microsoft />,
        size: "w-[50px]",
    },
];

const SECONDARY_PRODUCTS: Product[] = [
    {
        name: "Facebook",
        component: () => <Facebook />,
        size: "w-[50px]",
    },
    {
        name: "Github",
        component: () => <Github />,
        size: "w-[50px]",
    },
    {
        name: "Hubspot",
        component: () => <HubSpot />,
        size: "w-[50px]",
    },
    {
        name: "OpenAI",
        component: () => <OpenAI />,
        size: "w-[50px]",
    },
    {
        name: "Notion",
        component: () => <Notion />,
        size: "w-[50px]",
    },
    {
        name: "Shopify",
        component: () => <Shopify />,
        size: "w-[50px]",
    },
];

const ProductsSection = () => {
    return (
        <section className="border-b">
            <div className="mx-auto max-w-4xl border-r border-l px-4 py-8 lg:px-0">
                {/* Product components would go here */}
                <ProductsList
                    className="grid grid-cols-2 items-center gap-10 px-4 transition-[opacity,transform] duration-500 sm:grid-cols-3 md:grid-cols-6"
                    products={PRIMARY_PRODUCTS}
                />
                <ProductsList
                    className="mt-10 hidden grid-cols-2 items-center gap-10 px-4 transition-[opacity,transform] duration-500 sm:grid-cols-3 md:grid md:grid-cols-6"
                    products={SECONDARY_PRODUCTS}
                />
            </div>
        </section>
    );
};

export default ProductsSection;
