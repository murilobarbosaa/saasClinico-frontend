import React from "react";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { PeaceOfMind } from "./components/PeaceOfMind";
import { Footer } from "../../components/layout/Footer";

export const LandingPage = () => {
  return (
    <>
      <Hero />
      <PeaceOfMind />
      <Features />
      <Footer />
    </>
  );
};
