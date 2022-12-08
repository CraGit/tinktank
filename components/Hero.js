import Button from "./Button";
import Image from "next/image";
import { useRouter } from "next/router";
export default function Hero({ background, title, botun }) {
  const router = useRouter();
  if (background.fields.file.contentType === "video/mp4") {
    return (
      <div className="w-full relative flex flex-col justify-around items-center h-[55vh] sm:h-screen overflow-hidden">
        <div className="bg-black/25 w-full h-full absolute top-0 left-0 z-20 flex justify-center items-center">
          {/* <h1 className="text-white uppercase text-2xl sm:text-5xl text-center pb-9 font-bold">
            {title}
          </h1> */}
          {/* <Image
            src="/images/heading/cover-title.svg"
            fill
            alt="cover-title"
          /> */}
        </div>
        <div className="px-8 mt-16 md:mt-28 z-30">
          <h1 className="text-white font-black text-4xl md:text-6xl">
            THE COZIEST <span className="text-red-700">COWORKING</span> SPACE
          </h1>
          <p className="mt-8 text-white font-bold text-lg md:text-xl">
            {router.locale === "en"
              ? "Send us an inquiry and secure your spot in our shared office now."
              : "Pošalji nam upit i osiguraj svoje mjesto u uredu"}
          </p>
          {/* <div className="mt-16 space-y-2 lg:space-y-0 md:w-max sm:space-x-6">
            <button
              type="button"
              onClick={() => router.push("/contact")}
              className="w-full py-3 px-6 text-center rounded-full transition bg-red-700 hover:bg-red-500 active:bg-red-500 focus:bg-red-500 sm:w-max"
            >
              <span className="block font-semibold text-sm">Contact Us</span>
            </button>
            <button
              type="button"
              onClick={() => router.push("/about")}
              className="w-full py-3 px-6 text-center rounded-full transition border border-gray-200  active:border-red-700 hover:border-red-700 hover:text-gray-200 sm:w-max"
            >
              <span className="block font-semibold text-sm">About us</span>
            </button>
          </div> */}
        </div>
        <div className="relative z-30 mb-10 ">
          <Button link="#contact" text={botun} />
        </div>
        <video
          src={`https:${background.fields.file.url}`}
          autoPlay
          loop
          muted
          playsInline
          className="absolute z-10 h-full object-cover sm:w-full"
          // className="w-auto min-w-full min-h-full max-w-none"
        />
      </div>
    );
  } else {
    return <div>Hero</div>;
  }
}
