import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";

const Lang = () => {
  const router = useRouter();
  return (
    <Link href={router.asPath} locale={router.locale === "en" ? "hr" : "en"} className="flex justify-center items-center h-16 leading-[4rem] border-b-4 border-transparent hover:opacity-90 transition-all duration-100">

        <Image
          src={router.locale === "en" ? "/images/flags/hr.svg" : "/images/flags/en.svg"}
          alt="language"
          height="25"
          width="25"
        />

    </Link>
  );
};

export default Lang;
