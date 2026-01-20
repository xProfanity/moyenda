import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Promotions from "@/components/Promotions";
import React from "react";

export default function Home() {
  return (
    <>
      <Hero />
      <Promotions />
      <Products />
      <Footer />
    </>
  );
}
