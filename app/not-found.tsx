import Link from "next/link";
import Pixel from "@/components/Pixel";
import { SHIBA, SHIBA_PALETTE } from "@/lib/sprites";

export default function NotFound() {
  return (
    <div className="page" style={{ textAlign: "center" }}>
      <Pixel map={SHIBA} palette={SHIBA_PALETTE} style={{ width: 128, margin: "0 auto 24px" }} />
      <h1 className="page__title" style={{ color: "var(--pink)" }}>Game over</h1>
      <p className="page__lead" style={{ margin: "0 auto 28px" }}>
        404: this page wandered off chasing a squirrel.
      </p>
      <Link href="/" className="btn">▶ Continue</Link>
    </div>
  );
}
