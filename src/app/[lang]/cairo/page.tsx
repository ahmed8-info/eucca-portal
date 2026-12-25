import React from "react";
import { BookOpen, Calendar, Clock, Mail, MapPin, Phone } from "lucide-react";
import { getDict, normalizeLocale } from "@/data";
import { pagesW3 } from "@/data/pagesW3";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { AppointmentForm } from "@/components/interactive/AppointmentForm";
import { assetPath } from "@/lib/assetPath";
import { getImagePositionClass } from "@/lib/imagePosition";

export default async function CairoBranchPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const locale = normalizeLocale(rawLang);
  const dict = getDict(locale);
  const isAr = locale === "ar";
  const content = pagesW3[locale].cairo;
  const cairoCourses = dict.courses.filter((c) => c.branch === "cairo");

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: isAr ? "الرئيسية" : "Home", href: `/${locale}/` },
          { label: isAr ? "الفروع العالمية" : "Branches", href: `/${locale}/branches/` },
          { label: isAr ? "القاهرة" : "Cairo" },
        ]}
        title={content.heroTitle}
        subtitle={content.heroSubtitle}
      >
        <div className="pt-2 flex flex-wrap items-center gap-4">
          <span
            dir="ltr"
            className="font-label px-2.5 py-1 border border-paper/40 text-paper rounded-[2px]"
          >
            {content.urlBadge}
          </span>
          <span className="font-ui text-xs text-paper/85 inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {content.hours}
          </span>
        </div>
      </PageHero>

      {/* About Cairo + Architectural Photo */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                overline={content.aboutOverline}
                title={content.aboutTitle}
                dir={dict.dir}
              />
              <p className="font-body text-ink leading-relaxed">{content.aboutBody}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button variant="primary" href="#book-appointment">
                  {isAr ? "احجز موعداً بالمركز" : "Book an Appointment"}
                </Button>
                <Button variant="secondary" href={`/${locale}/portals/languages/`}>
                  {isAr ? "استكشف الدورات" : "Browse All Courses"}
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-video w-full overflow-hidden border border-grey-30 bg-grey-10">
                <img
                  src={assetPath("/images/real-cairo-conference.jpg")}
                  alt={content.heroTitle}
                  className={`w-full h-full object-cover ${getImagePositionClass("/images/real-cairo-conference.jpg")}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Language Cohorts */}
      <section className="bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.coursesOverline}
            title={content.coursesTitle}
            linkLabel={isAr ? "جميع الدورات" : "All Courses"}
            linkHref={`/${locale}/portals/languages/`}
            dir={dict.dir}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cairoCourses.map((course) => (
              <article
                key={course.id}
                className="group eucca-card bg-paper border border-flag-blue overflow-hidden flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(course.image)}
                    alt={course.title}
                    className={`w-full h-full object-cover ${getImagePositionClass(course.image)} eucca-img-zoom`}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="cefr">{course.level}</Badge>
                      <Badge variant="active">{course.modeLabel}</Badge>
                    </div>
                    <h3 className="font-editorial text-2xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors">
                      {course.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 font-ui text-xs text-ink pt-2 border-t border-grey-20">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-flag-blue" />
                        {course.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-flag-blue" />
                        {course.intake}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant={course.slug ? "primary" : "secondary"}
                    href={course.slug ?? `/${locale}/portals/languages/courses/french-a1/`}
                  >
                    {isAr ? "التفاصيل والتسجيل" : "View Details & Enroll"}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Local Events */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.eventsOverline}
            title={content.eventsTitle}
            dir={dict.dir}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.events.map((ev) => (
              <article
                key={ev.title}
                className="group eucca-card bg-grey-10 border border-grey-30 overflow-hidden flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden bg-grey-10 border-b border-grey-30">
                  <img
                    src={assetPath(ev.image)}
                    alt={ev.title}
                    className={`w-full h-full object-cover ${getImagePositionClass(ev.image)} eucca-img-zoom`}
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="active">{ev.category}</Badge>
                    <span className="font-ui text-xs font-bold text-flag-blue">{ev.date}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-wordmark-blue group-hover:text-flag-blue transition-colors leading-snug">
                    {ev.title}
                  </h3>
                  <p className="font-ui text-xs text-brand-grey inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-flag-blue shrink-0" />
                    <span>{ev.location}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Booking + Location Card */}
      <section id="book-appointment" className="scroll-mt-24 bg-grey-10 border-y border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={isAr ? "زيارة المركز" : "Plan Your Visit"}
            title={isAr ? "احجز موعداً استشارياً بالمركز" : "Book an Advisory Appointment"}
            dir={dict.dir}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <AppointmentForm locale={locale} />
            </div>
            <aside className="lg:col-span-4 bg-wordmark-blue text-paper border-t-[3px] border-brand-gold p-6 space-y-5">
              <h3 className="font-display text-2xl font-bold">
                {isAr ? "معلومات الموقع والعمل" : "Location & Hours"}
              </h3>
              <dl className="space-y-4 font-ui text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-paper/80 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-label text-paper/70">{content.addressLabel}</dt>
                    <dd className="text-paper mt-0.5">{content.address}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-paper/80 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-label text-paper/70">{content.hoursLabel}</dt>
                    <dd className="text-paper mt-0.5">{content.hours}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-paper/80 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-label text-paper/70">{content.phoneLabel}</dt>
                    <dd className="text-paper mt-0.5" dir="ltr">
                      {content.phone}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-paper/80 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-label text-paper/70">{content.emailLabel}</dt>
                    <dd className="text-paper mt-0.5" dir="ltr">
                      {content.email}
                    </dd>
                  </div>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Consular Liaison */}
      <section className="bg-paper">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.consularOverline}
            title={content.consularTitle}
            dir={dict.dir}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.consularServices.map((c) => (
              <div
                key={c.num}
                className="eucca-card-subtle bg-paper border border-grey-30 border-t-[3px] border-t-flag-blue p-6 space-y-2.5"
              >
                <span className="font-numeral">{c.num}</span>
                <h3 className="font-editorial text-xl font-bold text-wordmark-blue">{c.title}</h3>
                <p className="font-body text-sm text-ink">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Directorate Team */}
      <section className="bg-grey-10 border-t border-grey-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 space-y-8">
          <SectionHeader
            overline={content.teamOverline}
            title={content.teamTitle}
            dir={dict.dir}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.team.map((member) => (
              <div key={member.name} className="eucca-card-subtle bg-paper border border-grey-30 p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-flag-blue text-paper flex items-center justify-center font-ui text-sm font-bold shrink-0">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-editorial text-lg font-bold text-wordmark-blue">
                      {member.name}
                    </h3>
                    <p className="font-ui text-xs text-flag-blue font-bold">{member.role}</p>
                  </div>
                </div>
                <p className="font-body text-sm text-ink">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        overline={isAr ? "شبكة عالمية" : "Global Network"}
        title={
          isAr
            ? "استكشف باقي الفروع الأوروبية والمراكز الإقليمية"
            : "Explore our European offices and regional hubs worldwide"
        }
        primaryLabel={isAr ? "خريطة الفروع" : "Interactive Branches Map"}
        primaryHref={`/${locale}/branches/`}
        secondaryLabel={isAr ? "تواصل مع المقر" : "Contact HQ"}
        secondaryHref={`/${locale}/contact/`}
      />
    </>
  );
}
