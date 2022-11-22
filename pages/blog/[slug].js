import { useRouter } from "next/router";

export default function Article() {
  const router = useRouter();
  return <div>{router.query.slug}</div>;
}
