import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import Lang from "./Lang";

export default function Header() {
  const router = useRouter();
  const [mobileNavOpened, setMobileNavOpened] = useState(false);
  const toggleMobileNav = () => setMobileNavOpened(!mobileNavOpened);
  const active = "";

  return (
    <header className="sticky top-0 z-50 bg-white/90">
      <div className="flex  items-center justify-between h-16 mx-auto max-w-screen-2xl sm:px-6 lg:px-8">
        <div className="flex items-center w-full">
          <Link
            href="/"
            locale={router.local}
            className="flex p-2 mr-auto lg:mr-2 font-bold"
          >
            <Image
              src="/images/logo/logo.svg"
              height="50"
              width="140"
              alt="logo"
            />
          </Link>
          <div className="lg:hidden pr-2">
            <Lang />
          </div>
          <button
            type="button"
            className="p-2 lg:hidden"
            onClick={toggleMobileNav}
            aria-expanded={mobileNavOpened}
            aria-controls="mobile-menu"
            aria-label="Open main menu"
          >
            <svg
              className="w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        <div className="flex justify-end flex-shrink-0">
          <nav
            className="hidden lg:tracking-wide lg:text-xs lg:space-x-4 lg:flex lg:items-center "
            aria-label="Desktop Menu"
            role="navigation"
          >
            <Link
              className={`uppercase font-semibold block h-16  border-b-4 border-transparent hover:text-red-700 leading-[4rem] ${
                active ? "text-red-700" : ""
              }`}
              href="/"
            >
              {router.locale === "en" ? "home" : "početna"}
            </Link>
            <Link
              className={`uppercase font-semibold block h-16  border-b-4 border-transparent hover:text-red-700 leading-[4rem] ${
                active ? "text-red-700" : ""
              }`}
              href="/#about"
            >
              {router.locale === "en" ? "about" : "o nama"}
            </Link>

            <Link
              className={`uppercase font-semibold block h-16  border-b-4 border-transparent hover:text-red-700 leading-[4rem] ${
                active ? "text-red-700" : ""
              }`}
              href="/#price"
            >
              {router.locale === "en" ? "price" : "cijene"}
            </Link>
            <Link
              className={`uppercase font-semibold block h-16  border-b-4 border-transparent hover:text-red-700 leading-[4rem] ${
                active ? "text-red-700" : ""
              }`}
              href="/#photos"
            >
              {router.locale === "en" ? "photos" : "fotografije"}
            </Link>
            <Link
              className={`uppercase font-semibold block h-16  border-b-4 border-transparent hover:text-red-700 leading-[4rem] ${
                active ? "text-red-700" : ""
              }`}
              href="/articles"
            >
              {router.locale === "en" ? "articles" : "članci"}
            </Link>

            <Link
              className={`uppercase font-semibold block h-16  border-b-4 border-transparent hover:text-red-700 leading-[4rem] ${
                active ? "text-red-700" : ""
              }`}
              href="/#location"
            >
              {router.locale === "en" ? "location" : "lokacija"}
            </Link>
            <a
              className="uppercase font-semibold block h-16  border-b-4 border-transparent hover:text-red-700 leading-[4rem]"
              target="_blank"
              rel="noreferrer"
              href="https://edukacije.tinktank.hr"
            >
              {router.locale === "en" ? "education" : "edukacije"}
            </a>
            <Link
              className={`uppercase font-semibold block h-16  border-b-4 border-transparent hover:text-red-700 leading-[4rem] ${
                active ? "text-red-700" : ""
              }`}
              href="/#contact"
            >
              {router.locale === "en" ? "contact" : "kontakt"}
            </Link>

            {/* <Link
              className={`block h-16  border-b-4 border-transparent hover:text-red-700 leading-[4rem] ${
                active ? "text-red-700" : ""
              }`}
              href="/blog"
              locale={router.locale}
            >
              {router.locale === "en"
                ? "working in Croatia"
                : "rad u Hrvatskoj"}
            </Link> */}

            {/* {MENU_ITEMS.map((item) => {
              let active;

              router.pathname === item.href
                ? (active = true)
                : (active = false);
              return (
                <MenuItem
                  key={item.href}
                  {...item}
                  locale={router.locale}
                  active={active}
                />
              );
            })} */}
            <Lang />
            {/* <li className="relative group list-none">
              <a
                className=" hover:opacity-90 transition-all duration-100"
                href="https://wa.me/38598000000"
              >
                <Image
                  src="/images/whatsapp.svg"
                  alt="language"
                  height="64px"
                  width="19px"
                />
              </a>
            </li> */}
          </nav>

          {/* MOBILNI MENU */}
          <nav
            id="mobile-menu"
            aria-label="Mobile Menu"
            role="navigation"
            className="overscroll-y-auto"
          >
            {mobileNavOpened && (
              <div
                className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                onClick={() => setMobileNavOpened(false)}
              ></div>
            )}

            <ul
              onClick={toggleMobileNav}
              className={`bg-red-700/90 text-white flex flex-col text-3xl tracking-wider fixed top-0 right-0 w-[75vw] h-full z-50 justify-center items-end pr-4 space-y-1 translate-x-full ${
                !mobileNavOpened
                  ? "opacity-0"
                  : "opacity-100 -translate-x-0 ease-in-out"
              } transition-all duration-200 lg:hidden`}
            >
              {/* {MENU_ITEMS.map((item) => {
                let active;
                router.pathname === item.href
                  ? (active = true)
                  : (active = false);
                return (
                  <MenuItem
                    key={item.href}
                    {...item}
                    locale={router.locale}
                    active={active}
                  />
                );
              })} */}
              <li>
                <Link
                  className={`uppercase font-bold text-xl block h-12   border-transparent hover:text-red-700 ${
                    active ? "text-red-700" : ""
                  }`}
                  href="/"
                >
                  {router.locale === "en" ? "home" : "početna"}
                </Link>
              </li>
              <li>
                <Link
                  className={`uppercase font-bold text-xl block h-12   border-transparent hover:text-red-700 ${
                    active ? "text-red-700" : ""
                  }`}
                  href="/#about"
                >
                  {router.locale === "en" ? "about" : "o nama"}
                </Link>
              </li>

              <li>
                <Link
                  className={`uppercase font-bold text-xl block h-12   border-transparent hover:text-red-700 ${
                    active ? "text-red-700" : ""
                  }`}
                  href="/#price"
                >
                  {router.locale === "en" ? "price" : "cijene"}
                </Link>
              </li>
              <li>
                <Link
                  className={`uppercase font-bold text-xl block h-12   border-transparent hover:text-red-700 ${
                    active ? "text-red-700" : ""
                  }`}
                  href="/#photos"
                >
                  {router.locale === "en" ? "photos" : "fotografije"}
                </Link>
              </li>
              <li>
                <Link
                  className={`uppercase font-bold text-xl block h-12   border-transparent hover:text-red-700 ${
                    active ? "text-red-700" : ""
                  }`}
                  href="/articles"
                >
                  {router.locale === "en" ? "articles" : "članci"}
                </Link>
              </li>

              <li>
                <Link
                  className={`uppercase font-bold text-xl block h-12   border-transparent hover:text-red-700 ${
                    active ? "text-red-700" : ""
                  }`}
                  href="/#location"
                >
                  {router.locale === "en" ? "location" : "lokacija"}
                </Link>
              </li>
              <a
                className="uppercase font-bold text-xl block h-12   border-transparent hover:text-red-700"
                href="https://edukacije.tinktank.hr"
                target="_blank"
                rel="noreferrer"
              >
                {router.locale === "en" ? "education" : "edukacije"}
              </a>
              <li>
                <Link
                  className={`uppercase font-bold text-xl block h-12   border-transparent hover:text-red-700 ${
                    active ? "text-red-700" : ""
                  }`}
                  href="/#contact"
                >
                  {router.locale === "en" ? "contact" : "kontakt"}
                </Link>
              </li>
              {/* <li>
              {/*   <Link
                  className={`block h-12   border-transparent hover:text-red-700 ${
                    active ? "text-red-700" : ""
                  }`}
                  href="/blog"
                  locale={router.locale}
                >
                  {router.locale === "en"
                    ? "working in Croatia"
                    : "rad u Hrvatskoj"}
                </Link>
              {/* </li> */}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
