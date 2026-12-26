import React from "react";

import { Footer } from "@/components/elements/app-footer";
import { Header } from "@/components/elements/app-header";
import { Spotlight } from "@/components/ui/spotlight-new";
type Props = {
  children: React.ReactNode;
};
export default function WithLayout(props: Props) {
  return (
    <div className="w-full min-h-screen">
      <Header />
      <main className="pt-24 pb-4 px-6 sm:px-12 overflow-clip">
        <div className="fixed inset-0">
          <Spotlight />
        </div>
        {props.children}
      </main>
      <Footer />
    </div>
  );
}
