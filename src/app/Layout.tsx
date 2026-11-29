import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import Header from "@avalon/components/layout/Header";
import Footer from "@avalon/components/layout/Footer";

const Layout = ({ children }: { children: (isDark: boolean) => ReactNode }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const switchTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    <>
      <Header isDark={isDark} switchTheme={switchTheme} />
      <main>{children(isDark)}</main>
      <Footer />
    </>
  );
};

export default Layout;
