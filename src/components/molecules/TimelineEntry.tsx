import { BrandIcon } from "@/components/atoms/BrandIcon";
import { Heading } from "@/components/atoms/Heading";
import { Link } from "@/components/atoms/Link";
import { Text } from "@/components/atoms/Text";

type TimelineEntryProps = {
  /** Preformatted, e.g. "Jul 2023 – present" */
  period: string;
  role: string;
  company: string;
  /** Company website — the name opens in a new tab when set */
  companyUrl?: string;
  /** Company LinkedIn page — shown as an icon link after the name */
  companyLinkedinUrl?: string;
  location: string;
  /** Expandable project detail (rendered by the organism) */
  children?: React.ReactNode;
};

/** One role on the experience timeline: years on the left rail, detail right. */
export function TimelineEntry({
  period,
  role,
  company,
  companyUrl,
  companyLinkedinUrl,
  location,
  children,
}: TimelineEntryProps) {
  return (
    <div className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:gap-x-10">
      <Text as="span" mono size="sm" tone="muted" className="sm:pt-0.5 sm:text-right">
        {period}
      </Text>
      <div className="min-w-0">
        <Heading as="h3" size="md">
          {role}
        </Heading>
        <Text tone="muted" size="sm" className="mt-1">
          {companyUrl ? <Link href={companyUrl}>{company}</Link> : company}
          {companyLinkedinUrl ? (
            <>
              {" "}
              <Link
                href={companyLinkedinUrl}
                ariaLabel={`${company} on LinkedIn`}
                className="inline-flex translate-y-[2px] no-underline"
              >
                <BrandIcon brand="linkedin" size={13} />
              </Link>
            </>
          ) : null}{" "}
          · {location}
        </Text>
        {children ? <div className="mt-4 space-y-2">{children}</div> : null}
      </div>
    </div>
  );
}
