"use client";

import ScrollTopButton from "./components/ScrollTopButton";
import ScrollReveal from "./components/ScrollReveal";
import TopNav from "./components/TopNav";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import WorkSection from "./components/WorkSection";
import WhyChooseSection from "./components/WhyChooseSection";
import FaqSection from "./components/FaqSection";
import FeedbackSection from "./components/FeedbackSection";

export default function HomePage() {
  return (
    <div className="relative isolate overflow-x-clip bg-[#F9F9F8] text-neutral-900">
      <TopNav />
      <HeroSection />

      <AboutSection />

      <WorkSection />

      <WhyChooseSection />

      <FaqSection />

      <FeedbackSection />

      <ScrollReveal origin="up" className="relative z-10">
        <section className="bg-black text-white mt-16 p-10">
          <div className=" font-[poppins] text-left md:text-center">
            <h2 className=" lg:text-xl leading-10">
              Need a Full-Stack WEB Developer <br />
              Get In Touch With Us
            </h2>
            <p className="mt-8  lg:text-xl">
              Have a project in mind or need expert website designer and website
              developer in Nigeria? <br />
              Get in touch with me today! Click the link below to start a
              conversation.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              window.open(
                "https://wa.me/2347065968213?text=Hello%2C%20i%20am%20contacting%20you%20from%20your%20website.%20I%20need%20your%20service%20for%20%28_______%29",
                "_blank",
                "noopener,noreferrer",
              )
            }
            className="mt-6 text-lg bg-orange-500 rounded block hover:bg-white hover:text-black md:mx-auto"
          >
            <span className="py-2 px-7 inline-block">Contact Us</span>
          </button>
        </section>
      </ScrollReveal>

      <ScrollTopButton />
    </div>
  );
}
