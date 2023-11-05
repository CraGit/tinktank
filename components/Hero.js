import Button from "./Button";

import { useRouter } from "next/router";
// import PromoBanner from "./PromoBanner";
import Image from "next/image";
export default function Hero({ background, botun, promoBannerText }) {
  const router = useRouter();
  return (
    <>
      {/* {promoBannerText.length > 0 && (
        <PromoBanner
          text={promoBannerText}
          link="/promo"
          botun={router.locale === "en" ? "Click Here" : "Saznaj više"}
        />
      )} */}
      <div className="w-full relative flex flex-col justify-around items-start md:items-center h-[55vh] sm:h-screen overflow-hidden">
        <div className="bg-black/25 w-full h-full absolute top-0 left-0 z-20 flex justify-center items-center"></div>
        <div className="px-8 mt-16 md:mt-60 z-30 md:text-center">
          {router.locale === "en" ? (
            <h1 className="text-white font-black text-4xl md:text-6xl">
              THE COZIEST{" "}
              <span className="text-red-700 bg-white/70 mt-4">COWORKING</span>
              <br /> <span className="md:inline-block md:mt-3">SPACE</span>
            </h1>
          ) : (
            <h1 className="text-white font-black text-4xl md:text-6xl">
              TINK TANK{" "}
              <span className="text-red-700 bg-white/70 mt-4">EDUKACIJE</span>
              <br />{" "}
              <span className="md:inline-block md:mt-3">I COWORKING</span>
            </h1>
          )}

          <p className="mt-4 text-white font-bold text-lg md:text-xl md:text-center">
            {router.locale === "en"
              ? "Send us an inquiry and secure your spot in our shared office now."
              : "Pošalji nam upit i osiguraj svoje mjesto u uredu"}
          </p>
        </div>
        <div className="relative z-30 mb-10 ml-8 md:ml-0">
          <Button link="#contact" text={botun} />
        </div>
        {background.fields.file.contentType === "video/mp4" && (
          <video
            src={`https:${background.fields.file.url}`}
            autoPlay
            loop
            muted
            playsInline
            className="absolute z-10 h-full object-cover sm:w-full"
          />
        )}
        {background.fields.file.contentType !== "video/mp4" && (
          <Image
            src={`https:${background.fields.file.url}`}
            alt={background.fields.title}
            className="absolute z-10 h-full object-cover sm:w-full"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        )}
      </div>
    </>
  );
}
