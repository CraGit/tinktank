import type { KeyValue } from "@/lib/types";
import FaqItem from "./FaqItem";

type FaqListProps = {
  items: KeyValue[];
};

export default function FaqList({ items }: FaqListProps) {
  return (
    <div className="mt-4">
      {items.map((faq, index) => (
        <FaqItem
          key={faq.id || `${faq.key}-${index}`}
          question={faq.key}
          answer={faq.value}
        />
      ))}
    </div>
  );
}
