"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

<<<<<<< HEAD
=======
import Header from "@/components/ui/header";
import "./css/hero.css";
>>>>>>> richa-changes
export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    AOS.init({
      once: true,
      disable: "phone",
      duration: 700,
      easing: "ease-out-cubic",
    });
  }, []);

<<<<<<< HEAD
  return <>{children}</>; // Only render children, no Header here
}
=======
  return (
    <>
      <Header />
      <main className="grow">{children}</main>
      
    </>
  );
}
>>>>>>> richa-changes
