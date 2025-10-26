// components/HeroSection.tsx
import Image from "next/image";
import Link from "next/link";

type Stat = { value: string; label: string; };

type HeroSectionProps = {
    eyebrow?: string;
    titleLines?: string[];
    description?: string;
    ctaText?: string;
    heroImageSrc?: string;
    heroImageAlt?: string;
    bgClass?: string;
    stats?: Stat[];
};

export default function LuxuryHero({
    eyebrow,
    titleLines = ["FIND CLOTHES", "THAT MATCHES", "YOUR STYLE"],
    description = "Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.",
    ctaText = "Shop Now",
    heroImageSrc = "lux.png",
    heroImageAlt = "Model",
    bgClass = "bg-[#F2F0F1]",
    stats = [
        { value: "200+", label: "International Brands" },
        { value: "2,000+", label: "High-Quality Products" },
        { value: "30,000+", label: "Happy Customers" },
    ],
}: HeroSectionProps) {
    return (
        <section className={`${bgClass} w-full`}>
            <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
                <div className="relative bg-transparent rounded-none">
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
                        {/* SOL KISIM */}
                        <div className="lg:col-span-7">
                            {eyebrow && <p className="text-sm text-gray-500 uppercase mb-3">{eyebrow}</p>}

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-black">
                                {titleLines.map((line, idx) => (
                                    <span key={idx} className="block">{line}</span>
                                ))}
                            </h1>

                            <p className="mt-4 text-gray-600 max-w-xl">{description}</p>

                            <div className="mt-6 flex items-center gap-6">
                                <Link
                                    href={'/collections'}
                                    className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-black text-white text-sm font-medium shadow-sm hover:opacity-95 focus:ring-2 focus:ring-black/30"
                                >
                                    {ctaText}
                                </Link>

                            </div>

                            <div className="mt-10 grid grid-cols-3 gap-6 max-w-xl">
                                {stats.map((s, i) => (
                                    <div key={i} className="text-center">
                                        <div className="text-2xl sm:text-3xl font-bold">{s.value}</div>
                                        <div className="text-xs sm:text-sm text-gray-500 mt-1">{s.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* SAĞ GÖRSEL */}
                        <div className="lg:col-span-5 hidden lg:block relative">
                            <div className=" inset-y-0 right-0 w-[520px] flex items-end">
                                <div className="w-full h-[520px] relative pointer-events-none select-none">
                                    <Image
                                        src={heroImageSrc}
                                        alt={heroImageAlt}
                                        fill
                                        style={{ objectFit: "contain" }}
                                        sizes="(min-width: 1024px) 520px, 60vw"
                                        priority
                                        loading="eager"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* MOBILE GÖRSEL (alt) */}
                        <div className="lg:hidden px-2 mt-6">
                            <div className="w-full h-52 relative rounded-lg overflow-hidden">
                                <Image
                                    src={heroImageSrc}
                                    alt={heroImageAlt}
                                    fill
                                    style={{ objectFit: "cover" }}
                                    sizes="100vw"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
