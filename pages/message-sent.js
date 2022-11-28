import Head from "next/head";
import Section from "../components/Section";
import { useRouter } from "next/router";

const MessageSent = () => {
  const router = useRouter();
  return (
    <div>
      <Head>
        <title>Message Successfully Sent | Tink Tank Coworking</title>
        <meta
          name="description"
          content="Success message for form submission"
        />
        <meta name="robots" content="noindex"></meta>;
        <meta
          property="og:title"
          content="Tink Tank Coworking | Message Successfully Sent"
        />
        <meta property="og:description" content="Tink Tank Coworking" />
      </Head>
      <main className="my-16 md:mt-32">
        <Section
          podnaslov={router.locale === "en" ? "Thank you" : "Hvala vam"}
          naslov={
            router.locale === "en"
              ? "Message has been sent successfully."
              : "Poruka je uspješno poslana."
          }
          uvod={
            router.locale === "en"
              ? "We will get back to you as soon as possible."
              : "Odgovorit ćemo vam u najkraćem mogućem roku."
          }
        />
      </main>
    </div>
  );
};

export default MessageSent;
