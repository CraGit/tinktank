import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { BLOCKS, INLINES, type Document } from "@contentful/rich-text-types";
import { Link } from "@/i18n/navigation";
import { assetUrl } from "@/lib/contentful";

type RichTextProps = {
  document: Document;
  className?: string;
};

export default function RichText({ document, className }: RichTextProps) {
  const options = {
    renderNode: {
      [INLINES.HYPERLINK]: (node: { data: { uri: string } }, children: React.ReactNode) => {
        const uri = node.data.uri;
        const isInternal = uri.startsWith("/");
        if (isInternal) {
          return (
            <Link href={uri} className="text-brand underline underline-offset-2">
              {children}
            </Link>
          );
        }
        return (
          <a
            href={uri}
            target="_blank"
            rel="noreferrer"
            className="text-brand underline underline-offset-2"
          >
            {children}
          </a>
        );
      },
      [BLOCKS.EMBEDDED_ASSET]: (node: {
        data: {
          target: {
            fields: {
              title?: string;
              file: { url: string };
            };
          };
        };
      }) => {
        const file = node.data.target.fields.file;
        const title = node.data.target.fields.title || "";
        return (
          <div className="my-6 flex justify-center">
            <Image
              src={assetUrl(file.url)}
              height={300}
              width={500}
              className="rounded-xl"
              alt={title}
            />
          </div>
        );
      },
    },
  };

  return (
    <div
      className={
        className ||
        "prose max-w-none prose-headings:my-6 prose-headings:text-brand prose-p:my-3 prose-p:text-justify md:leading-7"
      }
    >
      {documentToReactComponents(document, options as never)}
    </div>
  );
}
