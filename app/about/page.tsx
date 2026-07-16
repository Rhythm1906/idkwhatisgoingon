import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About siNUsoid v10",
};

export default function AboutPage() {
  return <AboutClient />;
}
