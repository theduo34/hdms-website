import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { headingStyle } from "@/styles/font";

interface SchoolLogoProps {
    size?: "sm" | "md" | "lg";
    showName?: boolean;
    className?: string;
    /** Only the header logo is above the fold, so only it should load with priority. */
    priority?: boolean;
    /** Called when the logo is clicked (the mobile menu uses it to close itself). */
    onNavigate?: () => void;
}

const sizeMap = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-14 h-14",
};

/** School crest (optionally with name and motto), linking to the home page. */
export function SchoolLogo({ size = "md", showName = false, className, priority = false, onNavigate }: SchoolLogoProps) {
    return (
        <Link
            href="/"
            onClick={onNavigate}
            aria-label="HDM Heaven's Dew Montessori, home"
            className={cn("flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary", className)}
        >
            <span className={cn("relative block shrink-0 overflow-hidden rounded-full", sizeMap[size])}>
                <Image
                    src="/assets/images/logo/school-crest.png"
                    fill
                    sizes="56px"
                    className="object-cover bg-white"
                    priority={priority}
                    alt=""
                />
            </span>

            {showName && (
                <>
                    <span aria-hidden="true" className="w-px self-stretch rounded-full border border-secondary" />

                    <span aria-hidden="true" className="flex flex-col justify-center">
                        <span
                            className="mb-1 text-[6px] font-bold uppercase leading-none tracking-[0.25em] text-primary-foreground/50 md:text-[8px]"
                            style={headingStyle}
                        >
                            HDM
                        </span>
                        <span
                            className="text-[10px] font-black uppercase leading-[1.05] tracking-wide text-primary-foreground md:text-[12px]"
                            style={headingStyle}
                        >
                            Heaven&apos;s Dew
                            <br />
                            Montessori
                        </span>
                        <span className="mt-1 flex items-center gap-1 md:mt-1.5">
                            {["Faith", "Diligence", "Excellence"].map((word, i) => (
                                <span key={word} className="flex items-center gap-1">
                                    <span className="text-[4px] font-bold uppercase tracking-[0.15em] text-secondary md:text-[6px]">
                                        {word}
                                    </span>
                                    {i < 2 && <span className="text-[8px] text-secondary/80">•</span>}
                                </span>
                            ))}
                        </span>
                    </span>
                </>
            )}
        </Link>
    );
}
