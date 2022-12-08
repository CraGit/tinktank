import Header from "./Header";
import Footer from "./Footer";
import { useRouter } from "next/router";

export default function Layout({ children }) {
  const router = useRouter();

  return (
    <div>
      {router.pathname !== "/promo" && <Header />}
      {children}
      {router.pathname !== "/promo" && <Footer />}
    </div>
  );
}
