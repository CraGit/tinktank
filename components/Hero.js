import Button from "./Button";

export default function Hero({ background, title, botun }) {
  if (background.fields.file.contentType === "video/mp4") {
    return (
      <div className="relative flex items-end justify-center h-[60vh] lg:h-screen overflow-hidden">
        <div className="relative z-30 p-5 mb-12 lg:mb-48">
          <Button link="#contact" text={botun} />
        </div>
        <video
          src={`https:${background.fields.file.url}`}
          autoPlay
          loop
          muted
          className="absolute z-10 w-auto min-w-full min-h-full max-w-none"
        />
      </div>
    );
  } else {
    return <div>Hero</div>;
  }
}
