import Image from "next/image";

export default function ContactBar() {
  return (
    <a
      className="fixed bottom-4 right-4 z-40 transition-transform duration-200 hover:scale-105 md:bottom-6 md:right-6"
      href="https://wa.me/38598669565"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
    >
      <Image
        src="/images/icons/whatsapp.svg"
        alt="WhatsApp"
        height={56}
        width={56}
      />
    </a>
  );
}
