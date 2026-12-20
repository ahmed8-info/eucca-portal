"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { assetPath } from "@/lib/assetPath";

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/en/");
  }, [router]);

  return (
    <main className="min-h-screen bg-paper flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-xl w-full border border-grey-30 p-10 text-center space-y-6">
        <div className="flex justify-center py-4">
          <img
            src={assetPath("/brand/full-color-logo.svg")}
            alt="European Council for Culture Affairs (EU.C.C.A)"
            width={324}
            height={95}
            className="w-[324px] max-w-full h-auto"
          />
        </div>
        <div className="w-16 h-[3px] bg-brand-gold mx-auto" />
        <p className="font-body text-brand-grey text-sm">
          European Council for Culture Affairs — Choose your language:
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/en/"
            className="font-ui text-sm font-bold bg-flag-blue text-paper px-6 py-3 rounded-[2px] hover:bg-wordmark-blue transition-colors"
          >
            English (LTR)
          </Link>
          <Link
            href="/ar/"
            dir="rtl"
            className="font-ui text-sm font-semibold border border-flag-blue text-wordmark-blue px-6 py-3 rounded-[2px] hover:bg-flag-blue-20/40 transition-colors"
          >
            العربية (RTL)
          </Link>
        </div>
      </div>
    </main>
  );
}
