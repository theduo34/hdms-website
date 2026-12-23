import { SectionLabel } from "@/components/shared/section-label"
import { cn } from "@/lib/utils"

/** Heading block for the parent voices section (same layout as the live site). Only one instance carries the heading id. */
export function ParentVoicesIntro({ centered = false, headingId }: { centered?: boolean; headingId?: string }) {
  return (
    <div className={cn("flex flex-col gap-6", centered && "items-center text-center")}>
      <SectionLabel label="OUR FAMILIES" textColor="var(--color-foreground)" />
      <h2
        id={headingId}
        className="section-title mt-6 flex flex-col gap-1 text-center"
        // Sized to fit the narrow column beside the two card columns
        style={{ fontSize: "clamp(2.25rem, 3.6vw, 3.25rem)" }}
      >
        <span>VOICES OF</span>
        <span>HDM PARENTS</span>
      </h2>
      <p className="max-w-sm text-sm text-foreground/70">
        Every family that chooses HDM Heaven&apos;s Dew Montessori brings a unique story.
        Here are a few of the voices that make our community extraordinary.
      </p>
    </div>
  )
}
