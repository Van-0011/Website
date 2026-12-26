import Link from "next/link";
import { h1, wrap } from "@/components/ui";

export default function NotFound() {
  return (
    <div className={`${wrap} pt-12 md:pt-20`}>
      <h1 className={`${h1} max-w-[12ch]`}>This page is not here</h1>
      <p className="mt-6 text-xl">
        <Link href="/" className="font-semibold text-navy underline decoration-sky decoration-2 underline-offset-4">
          Go to the first page
        </Link>
      </p>
    </div>
  );
}
