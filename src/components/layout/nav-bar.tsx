"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SchoolLogo } from "@/components/layout/school-logo";
import { NavOverlay } from "@/features/navbar/nav-overlay";
import { MainNavMenu } from "@/features/navbar/main-nav-menu";
import { MenuToggleIcon } from "@/features/navbar/menu-toggle-icon";
import { useHeaderScroll } from "@/hooks/use-header-scroll";
import { cn } from "@/lib/utils";

const APPLY_URL = "/admissions/apply";

/**
 * Slim sticky header: logo, centred pill navigation, "Apply now" on the right.
 * Transparent over the home hero, solid navy with a soft blur once the page scrolls.
 * Below lg, a round menu button opens the full-screen menu.
 */
export function NavBar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    const { atTop, hidden } = useHeaderScroll(24);
    const transparent = pathname === "/" && atTop;

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        document.addEventListener("keydown", onKey);
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.documentElement.style.overflow = "";
        };
    }, [open]);

    return (
        <>
            <header
                className={cn(
                    "fixed inset-x-0 top-0 z-50 border-b font-heading text-primary-foreground transition-[background-color,border-color,backdrop-filter,transform] duration-300 motion-reduce:transition-none",
                    // A sticky filter bar has reached the top: slide away so it takes the header's place
                    hidden && !open && "-translate-y-full",
                    transparent
                        ? "border-transparent bg-transparent"
                        : "border-primary-foreground/10 bg-primary/90 backdrop-blur-md supports-[backdrop-filter]:bg-primary/80",
                )}
            >
                <div className="site-container flex h-14 items-center justify-between gap-4 md:h-[72px]">
                    <SchoolLogo showName size="sm" priority className="md:[&>span:first-child]:size-12" />

                    <MainNavMenu />

                    <div className="flex items-center gap-1.5">
                        <Link
                            href={APPLY_URL}
                            className="hidden h-11 items-center rounded-full bg-secondary px-5 text-[15px] font-bold text-secondary-foreground transition-colors hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground lg:inline-flex"
                        >
                            Apply now
                        </Link>
                        <button
                            type="button"
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                            aria-expanded={open}
                            aria-controls="nav-overlay"
                            className="grid size-11 place-items-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary lg:hidden"
                        >
                            <MenuToggleIcon />
                        </button>
                    </div>
                </div>
            </header>

            <NavOverlay open={open} onClose={() => setOpen(false)} />
        </>
    );
}
