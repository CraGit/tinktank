import Button from "./Button";

import { useRouter } from "next/router";

import Image from "next/image";
export default function HeroSecondary({ background, heroNaslov }) {
  const router = useRouter();

  return (
    <>
      <div className="w-full relative flex flex-col justify-around items-start md:items-center h-[55vh] overflow-hidden">
        <div className="bg-black/25 w-full h-full absolute top-0 left-0 z-20 flex justify-center items-center"></div>
        <div className="px-8 z-30 md:text-center">
          <h1 className="text-white font-black text-4xl md:text-6xl">
            {heroNaslov}
          </h1>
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
          />
        )}
      </div>
    </>
  );
}
