import { StaticLink } from "@/components/ui";
import { affiliatesEnabled, amazonActive } from "@/config/site";
export function Disclosure() {
  return (
    <p className="disclosure">
      {affiliatesEnabled
        ? "Findvora may earn a commission when you buy through an affiliate link."
        : "Findvora does not currently use affiliate links."}{" "}
      <StaticLink href="/affiliate-disclosure/">
        Affiliate disclosure
      </StaticLink>
      {amazonActive && (
        <> As an Amazon Associate I earn from qualifying purchases.</>
      )}
    </p>
  );
}
