import { PageHeader } from '@/components/shared/page-header'

export function ContactHero() {
    return (
        <PageHeader
            iconName="mail"
            label="Get In Touch"
            headingLine1="We'd love to"
            headingLine2="hear from you."
            watermark="Contact"
            description="Whether it's a question about admissions, a campus visit, or just a conversation — our team is here to help. Every message is read and responded to personally."
        />
    )
}
