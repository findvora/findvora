import Link from "next/link";
import { amazonActive } from "@/config/site";
export function Disclosure() {
  return (
    <p className="disclosure">
      Findvora may earn a commission when you buy through an affiliate link.{" "}
      <Link href="/affiliate-disclosure/">Affiliate disclosure</Link>
      {amazonActive && (
        <> As an Amazon Associate I earn from qualifying purchases.</>
      )}
    </p>
  );
}
