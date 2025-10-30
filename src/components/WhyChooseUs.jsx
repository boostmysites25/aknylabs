import React from "react";
import bgImg from "../assets/images/bg-img.webp";
import bannerImg from "../assets/images/banner.webp";
import ProvenExpertiseIcon from "./icons/ProvenExpertiseIcon";
import TimeEfficientIcon from "./icons/TimeEfficientIcon";
import ClientCentricIcon from "./icons/ClientCentricIcon";
import QualityIcon from "./icons/QualityIcon";
import EndToEndIcon from "./icons/EndToEndIcon";
import SupportIcon from "./icons/SupportIcon";
import TransparentReliableIcon from "./icons/TransparentReliableIcon";
import InnovativeIcon from "./icons/InnovativeIcon";

const content = [
  { icon: ProvenExpertiseIcon, title: "Proven Expertise" },
  { icon: TimeEfficientIcon, title: "Affordable & Time Efficient" },
  { icon: ClientCentricIcon, title: "Client-Centric Approach" },
  { icon: QualityIcon, title: "Commitment to Quality" },
  { icon: EndToEndIcon, title: "End-to-End Solutions" },
  { icon: SupportIcon, title: "Dedicated Support" },
  { icon: TransparentReliableIcon, title: "Transparent and Reliable" },
  { icon: InnovativeIcon, title: "Innovative Problem Solvers" },
];

const WhyChooseUs = () => {
  return (
    <div
      className="py-[5rem] relative bg-center bg-cover min-h-[50vh] text-secondary dark:text-white"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="absolute top-0 w-full h-full dark:bg-secondary/90 bg-white/90"></div>
      <div data-aos="fade-up" className="max-w-7xl mx-auto">
        <div
          className="mx-5 rounded-xl bg-center bg-cover relative"
          style={{ backgroundImage: `url(${bannerImg})` }}
        >
          <div className="absolute top-0 w-full h-full bg-white/90 dark:bg-secondary/80"></div>
          <div className="py-[3rem] px-5 rounded-xl dark:text-white relative z-10">
            <h1
              data-aos="fade-up"
              className="heading-2 max-w-[60rem] mx-auto text-center"
            >
              Why Choose Us?
            </h1>
            <div
              data-aos="fade-up"
              className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 mt-10"
            >
              {content.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col group items-center gap-3 rounded-xl p-5 transition-all duration-200 bg-black/10 dark:bg-gradient-to-b dark:from-primary dark:to-secondary"
                >
                  <item.icon className="w-[3.5rem] h-[3.5rem] transition-all duration-200 dark:text-white" />
                  <p className="text-center">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
