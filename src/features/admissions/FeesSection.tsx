import { AdmissionsSectionHead } from './admissions-section-head'
import { feesData } from './admissions'

const TH = 'px-5 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/70'
const TD = 'px-5 py-5 text-right text-[0.98rem] tabular-nums text-foreground/80'

/** The fee table, rendered on the server so the figures are in the page straight away. */
export function FeesSection() {
    return (
        <section id="fees" aria-labelledby="fees-heading">
            <AdmissionsSectionHead
                id="fees-heading"
                label="Fees & Tuition"
                title={<>Transparent <span className="text-secondary">Fee Structure</span></>}
                intro="We are committed to transparency in our fee structure. All fees are reviewed annually and communicated to families well in advance of each academic year."
            />
            <p className="mb-8 max-w-[62ch] border-l-2 border-secondary pl-4 text-[0.95rem] leading-[1.7] text-foreground/75">
                The figures below are indicative for the 2025/2026 academic year. Please contact
                our admissions office for a detailed breakdown including optional extras,
                after-school fees, and payment plan options.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-border">
                <table className="w-full min-w-[34rem] border-collapse">
                    <caption className="sr-only">Indicative fees by programme, in Ghana Cedis</caption>
                    <thead className="bg-muted">
                        <tr>
                            <th scope="col" className={`${TH} text-left`}>Programme</th>
                            <th scope="col" className={`${TH} text-right`}>Registration</th>
                            <th scope="col" className={`${TH} text-right`}>Termly</th>
                            <th scope="col" className={`${TH} text-right`}>Annual (Est.)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {feesData.map((row) => (
                            <tr key={row.programme}>
                                <th scope="row" className="px-5 py-5 text-left font-normal">
                                    <span className="block font-heading text-[1.05rem] font-semibold text-foreground">{row.programme}</span>
                                    <span className="mt-0.5 block text-[13px] text-foreground/60">{row.range}</span>
                                </th>
                                <td className={TD}>{row.registration}</td>
                                <td className={TD}>{row.termly}</td>
                                <td className={`${TD} font-semibold text-foreground`}>{row.annual}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <p className="mt-5 max-w-[62ch] text-[0.9rem] leading-[1.7] text-foreground/65">
                * Fees are in Ghana Cedis (GHS) and subject to annual review. Registration is a
                one-time non-refundable payment. Termly tuition is payable at the start of each
                term. Sibling discounts available - contact our office for details.
            </p>
        </section>
    )
}
