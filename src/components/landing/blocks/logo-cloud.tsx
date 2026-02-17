import Image from "next/image";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";

const LOGOS = [
  { name: "Nvidia", src: "/logos/nvidia.svg" },
  { name: "Column", src: "/logos/column.svg" },
  { name: "GitHub", src: "/logos/github.svg" },
  { name: "Nike", src: "/logos/nike.svg" },
  { name: "Lemon Squeezy", src: "/logos/lemonsqueezy.svg" },
  { name: "Laravel", src: "/logos/laravel.svg" },
  { name: "Lilly", src: "/logos/lilly.svg" },
  { name: "OpenAI", src: "/logos/openai.svg" },
];

export default function LogoCloud() {
  return (
    <section className="overflow-hidden bg-secondary py-16 dark:bg-background">
      <div className="group relative m-auto max-w-7xl px-6">
        <div className="flex flex-col items-center md:flex-row">
          <div className="md:max-w-44 md:border-r md:pr-6">
            <p className="text-end text-sm font-medium text-muted-foreground">
              Powering the best teams
            </p>
          </div>

          <div className="relative py-6 md:w-[calc(100%-11rem)]">
            {/* Increased gap to 128 to give the larger 48px logos room to breathe */}
            <InfiniteSlider gap={128} speed={40} speedOnHover={20}>
              {LOGOS.map((logo) => (
                <div
                  key={logo.name}
                  className="flex items-center justify-center"
                >
                  <Image
                    alt={`${logo.name} Logo`}
                    src={logo.src}
                    width={150}
                    height={48}
                    className="mx-auto h-12 w-auto object-contain dark:invert"
                    style={{
                      height: "48px",
                      width: "auto",
                    }}
                  />
                </div>
              ))}
            </InfiniteSlider>

            {/* Gradient Fades */}
            <div className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-secondary dark:from-background" />
            <div className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-secondary dark:from-background" />

            <ProgressiveBlur
              blurIntensity={1}
              className="pointer-events-none absolute top-0 left-0 h-full w-20"
              direction="left"
            />
            <ProgressiveBlur
              blurIntensity={1}
              className="pointer-events-none absolute top-0 right-0 h-full w-20"
              direction="right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
