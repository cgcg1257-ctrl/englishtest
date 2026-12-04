import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import ToTop from "./ToTop.jsx";
import ScrollManager from "./ScrollManager.jsx";

/** 원본 5개 HTML에 복사되어 있던 헤더, 푸터, 맨 위로 버튼을 한곳에 모은 틀 */
export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ToTop />
    </>
  );
}
