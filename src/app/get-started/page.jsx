import React from "react";
import GetStartedPage from "@/page_components/GetStartedPage";

export const metadata = {
  title: "Get Started | Free Quote | Reddy Anti Bird Solutions",
  description:
    "Request a free site visit and quote for invisible grills, anti-bird nets, safety nets and ceiling cloth hangers.",
};

export default async function GetStarted({ searchParams }) {
  const { need = "" } = await searchParams;
  return <GetStartedPage need={String(need)} />;
}
