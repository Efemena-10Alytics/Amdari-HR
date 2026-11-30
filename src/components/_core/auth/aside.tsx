import Image from "next/image";
import Link from "next/link";
import { BriefcaseBusiness, CalendarDays, Users } from "lucide-react";

/**
 * The brand panel beside every auth screen. It mirrors the main portal's aside
 * but carries HR copy — the intern testimonial reel and cohort controls there
 * have no counterpart in this product.
 */

const HIGHLIGHTS = [
  {
    icon: BriefcaseBusiness,
    title: "Publish roles in minutes",
    body: "Open a role, send it to the careers page and start collecting applications the same day.",
  },
  {
    icon: Users,
    title: "One pipeline for the team",
    body: "Applicants, notes and evaluations stay in one place, so every hiring decision has context.",
  },
  {
    icon: CalendarDays,
    title: "Interviews without the back and forth",
    body: "Check panel availability, schedule and send invitations from the same screen.",
  },
];

const Aside = () => {
  return (
    <aside className="hidden flex-col overflow-y-auto rounded-l-xl bg-[#0F4652] p-4 text-white lg:flex lg:w-[45%] xl:w-[42%] xl:p-5">
      <Link href="/auth/sign-in" className="inline-flex w-fit">
        <Image src="/logo-white.svg" height={52} width={100} alt="Amdari" priority />
      </Link>

      <div className="mt-12">
        <p className="text-sm font-semibold tracking-wide text-[#93B7BF] uppercase">
          Amdari HR portal
        </p>
        <h2 className="mt-3 font-clash-display text-3xl leading-tight font-semibold xl:text-4xl">
          Hire the people who move Amdari forward.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#B6CFD4]">
          Roles, applicants, interviews and reporting for the recruitment team.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4">
        {HIGHLIGHTS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-xl bg-[#135A6A]/60 p-4">
            <span
              aria-hidden
              className="flex size-9 items-center justify-center rounded-lg bg-[#0C5A66] text-[#93B7BF]"
            >
              <Icon className="size-4.5" />
            </span>
            <p className="mt-3 font-semibold">{title}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#B6CFD4]">{body}</p>
          </div>
        ))}
      </div>

      <p className="mt-auto pt-8 text-xs text-[#93B7BF]">
        Access is limited to HR personnel. Ask an administrator if you need an account.
      </p>
    </aside>
  );
};

export default Aside;
