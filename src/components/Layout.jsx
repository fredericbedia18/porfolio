import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

function Layout() {
  useEffect(() => {
    const blockMediaActions = (event) => {
      if (event.target.closest("img, video, canvas, picture")) {
        event.preventDefault();
      }
    };

    const blockMediaDrag = (event) => {
      if (event.target.closest("img, video, canvas, picture")) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", blockMediaActions);
    document.addEventListener("dragstart", blockMediaDrag);

    return () => {
      document.removeEventListener("contextmenu", blockMediaActions);
      document.removeEventListener("dragstart", blockMediaDrag);
    };
  }, []);

  return (
    <>
      <NavBar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
