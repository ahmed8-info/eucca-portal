import React from "react";

interface CertificateSpecimenProps {
  locale: "en" | "ar";
}

export function CertificateSpecimen({ locale }: CertificateSpecimenProps) {
  const isAr = locale === "ar";
  return (
    <div className="bg-paper border-2 border-flag-blue p-8 sm:p-10 text-center space-y-4">
      <p className="font-label text-flag-blue">
        {isAr ? "EU.C.C.A · شهادة كفاءة لغوية معتمدة" : "EU.C.C.A · Official Language Credential"}
      </p>
      <div className="w-16 h-[2px] bg-brand-gold mx-auto" />
      <h3 className="font-editorial text-2xl font-bold text-wordmark-blue">
        {isAr ? "شهادة الكفاءة اللغوية الأوروبية" : "Certificate of Language Proficiency"}
      </h3>
      <p className="font-label text-brand-grey">
        {isAr ? "أساسيات اللغة الفرنسية · المستوى A1 (CEFR)" : "French Foundations · CEFR Level A1"}
      </p>
      <div className="pt-4 border-t border-grey-30 flex flex-wrap items-center justify-between gap-2 text-xs text-brand-grey font-ui">
        <span>{isAr ? "رقم التحقق: EUCCA-2027-0001" : "Registry ID: EUCCA-2027-0001"}</span>
        <span>{isAr ? "ختم رقمي معتمد" : "Verified Digital Seal"}</span>
      </div>
    </div>
  );
}
