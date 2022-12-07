import Button from "./Button";
import Image from "next/image";
export default function Hero({ background, title, botun }) {
  if (background.fields.file.contentType === "video/mp4") {
    return (
      <div className="relative flex items-end justify-center h-[55vh] sm:h-screen overflow-hidden">
        <div className="bg-gray-500/40 w-full h-full absolute top-0 left-0 z-20 flex justify-center items-center">
          {/* <h1 className="text-white uppercase text-2xl sm:text-5xl text-center pb-9 font-bold">
            {title}
          </h1> */}
          <Image
            src="/images/heading/cover-title.svg"
            fill
            alt="cover-title"
          />
        </div>
        <div className="relative z-30 p-5 mb-3 sm:mb-12 lg:mb-48">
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
