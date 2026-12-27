import React from "react";

import { Footer } from "@/components/elements/app-footer";
import { Header } from "@/components/elements/app-header";
type Props = {
  children: React.ReactNode;
};
export default function WithLayout(props: Props) {
  return (
    <div className="w-full min-h-screen">
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <Header />
      <main className="pt-24 pb-4 px-5 sm:px-12 overflow-clip">{props.children}</main>
      <Footer />
    </div>
  );
}
