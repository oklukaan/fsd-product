// components/BrandBar.tsx
import Image from "next/image";


export type Brand = {
    id: string;
    name: string;
    logoSrc?: string;
    width?: number;
    height?: number;
};

type BrandBarProps = {
    className?: string;
    dark?: boolean;
    logoGap?: number;
};

export default function BrandBar({
    className = "",
    dark = true,
    logoGap = 40,
}: BrandBarProps) {
    const bgClass = dark ? "bg-black text-white" : "bg-white text-gray-800";
    const brands: Brand[] = [
        { id: "versace", name: "VERSACE", logoSrc: "/brands/Group (1).png", width: 220, height: 40 },
        { id: "zara", name: "ZARA", logoSrc: "/brands/Group.png", width: 220, height: 40 },
        { id: "gucci", name: "GUCCI", logoSrc: "/brands/gucci-logo-1 1.png", width: 220, height: 40 },
        { id: "prada", name: "PRADA", logoSrc: "/brands/prada-logo-1 1.png", width: 220, height: 40 },
    ];

    return (
        <div className={`${bgClass} ${className}`}>
            <div className=" px-4 py-8 overflow-x-auto">
                <div
                    className="flex items-center justify-center"
                    style={{ gap: `${logoGap}px`, minWidth: 0 }}
                >
                    {brands.map((b) => (
                        <div
                            key={b.id}
                            className="flex-shrink-0 flex items-center justify-center cursor-default"
                            style={{ minWidth: b.width ?? 140 }}

                        >
                            {b.logoSrc ? (
                                <Image
                                    src={b.logoSrc}
                                    alt={b.name}
                                    width={b.width ?? 140}
                                    height={b.height ?? 36}
                                    style={{ objectFit: "contain", filter: dark ? "brightness(0) invert(1)" : "none" }}
                                />
                            ) : (
                                <span className="font-semibold">{b.name}</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
