"use client";

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { site } from "../data/site";
import { usePathname } from "next/navigation";
import { CloseIcon, MailIcon, MenuIcon } from "./icons";

const links = [
  { href: "/#software", label: "Software" },
  { href: "/#publications", label: "Publications" },
  { href: "/presentations/", label: "Presentations" },
  { href: "/#experience", label: "Experience" },
];

const coot = { href: "/coot/", label: "Coot", logo: "/coot-logo.png" };

// The current page is marked by an accent bar along the bottom of the header.
const desktopLink =
  "-mb-px flex items-center border-b-2 border-transparent pt-0.5 text-sm font-medium text-muted transition-colors hover:text-ink aria-[current=page]:border-accent aria-[current=page]:text-ink";
const mobileLink =
  "rounded-md px-3 py-3 text-base font-medium text-muted transition-colors hover:bg-raised hover:text-ink aria-[current=page]:bg-raised aria-[current=page]:text-ink";

function isCurrent(href: string, path: string) {
  return !href.startsWith("/#") && path.startsWith(href);
}

export default function Navbar() {
  const path = usePathname();
  return (
    <Disclosure
      as="header"
      className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md"
    >
      {({ open }) => (
        <>
          <div className="shell flex h-16 items-center gap-3 sm:h-20 sm:gap-6">
            <a
              href="/"
              data-umami-event="nav-click"
              data-umami-event-link="Home"
              className="mr-auto min-w-0 rounded-md"
            >
              <span className="block truncate font-display text-base font-extrabold tracking-tight text-ink sm:text-lg">
                {site.name}
              </span>
              <span className="mt-0.5 hidden truncate text-xs text-muted lg:block">
                {site.role} · {site.org}
              </span>
            </a>

            <nav className="hidden items-stretch gap-7 self-stretch md:flex">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isCurrent(link.href, path) ? "page" : undefined}
                  data-umami-event="nav-click"
                  data-umami-event-link={link.label}
                  className={desktopLink}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={coot.href}
                aria-current={isCurrent(coot.href, path) ? "page" : undefined}
                data-umami-event="nav-click"
                data-umami-event-link={coot.label}
                className={`${desktopLink} gap-2`}
              >
                <img src={coot.logo} alt="" className="h-5 w-5" />
                {coot.label}
              </a>
            </nav>

            <span
              aria-hidden="true"
              className="hidden h-6 w-px bg-line md:block"
            />

            <a
              href="/#contact"
              data-umami-event="contact-click"
              data-umami-event-location="navbar"
              className="btn-primary h-10 w-10 shrink-0 px-0 sm:h-auto sm:w-auto sm:px-4"
            >
              <MailIcon className="h-4 w-4" />
              <span className="max-sm:sr-only">Contact</span>
            </a>

            <DisclosureButton
              data-umami-event={open ? "menu-close" : "menu-open"}
              className="-mr-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-raised hover:text-ink md:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
              <span className="sr-only">{open ? "Close menu" : "Menu"}</span>
            </DisclosureButton>
          </div>

          <DisclosurePanel className="border-t border-line bg-bg md:hidden">
            <nav className="shell flex flex-col py-3">
              {links.map((link) => (
                <DisclosureButton
                  key={link.href}
                  as="a"
                  href={link.href}
                  aria-current={isCurrent(link.href, path) ? "page" : undefined}
                  data-umami-event="nav-click"
                  data-umami-event-link={link.label}
                  data-umami-event-menu="mobile"
                  className={mobileLink}
                >
                  {link.label}
                </DisclosureButton>
              ))}
              <DisclosureButton
                as="a"
                href={coot.href}
                aria-current={isCurrent(coot.href, path) ? "page" : undefined}
                data-umami-event="nav-click"
                data-umami-event-link={coot.label}
                data-umami-event-menu="mobile"
                className={`${mobileLink} flex items-center gap-2`}
              >
                <img src={coot.logo} alt="" className="h-5 w-5" />
                {coot.label}
              </DisclosureButton>
            </nav>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}
