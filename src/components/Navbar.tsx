"use client";

import { images } from "@/data/content";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#products", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Shared link look: same color, no underline by default; hover scales + black underline */
const navLinkBase =
  "relative inline-block py-2 px-3 md:px-1 md:py-2.5 " +
  "text-neutral-900 no-underline " +
  "transition-all duration-300 ease-in-out " +
  "hover:scale-105 " +
  "after:content-[''] after:pointer-events-none after:absolute after:bottom-0 after:left-0 after:right-0 " +
  "after:h-0.5 after:bg-black after:origin-center after:scale-x-0 " +
  "after:transition-transform after:duration-300 after:ease-in-out " +
  "hover:after:scale-x-100";

/** Subtle active state: slightly stronger weight/color only — no underline */
const navLinkActive = "font-semibold text-black";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function getHashSnapshot() {
  return window.location.hash;
}

function getHashServerSnapshot() {
  return "";
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const hash = useSyncExternalStore(
    subscribeToHash,
    getHashSnapshot,
    getHashServerSnapshot,
  );

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" && hash === "";
    }
    if (href === "/#about") {
      return pathname === "/" && hash === "#about";
    }
    if (href === "/#products") {
      return pathname === "/" && hash === "#products";
    }
    return pathname === href;
  };

  return (
    <nav className="bg-neutral-primary fixed w-full z-20 top-0 start-0 border-b border-default">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <Image
            src={images.logo}
            className="h-9 w-auto"
            alt="Comptech Logo"
            width={140}
            height={34}
            priority
          />
        </Link>

        <div className="flex items-center md:order-2 gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            className="flex items-center justify-center md:hidden text-body hover:text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-2 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm w-10 h-10 focus:outline-none"
            aria-expanded={searchOpen}
          >
            <SearchIcon className="w-6 h-6" />
            <span className="sr-only">Search</span>
          </button>

          <label htmlFor="navbar-search-input" className="sr-only">
            Search
          </label>
          <div className="relative hidden md:block">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <SearchIcon className="w-4 h-4 text-body" />
            </div>
            <input
              type="text"
              id="navbar-search-input"
              className="block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body min-w-[200px]"
              placeholder="Search products..."
            />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
            aria-expanded={menuOpen}
            aria-controls="navbar-search"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
                d="M5 7h14M5 12h14M5 17h14"
              />
            </svg>
          </button>
        </div>

        <div
          id="navbar-search"
          className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${
            menuOpen ? "flex flex-col" : "hidden"
          }`}
        >
          <div className="relative mt-3 md:hidden w-full">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <SearchIcon className="w-4 h-4 text-body" />
            </div>
            <input
              type="text"
              className="block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
              placeholder="Search products..."
            />
          </div>

          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary w-full md:w-auto">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href} className="md:flex md:items-center">
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`${navLinkBase} rounded md:rounded-none ${active ? navLinkActive : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
        d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
      />
    </svg>
  );
}
