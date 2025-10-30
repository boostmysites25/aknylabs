import React from "react";
import bannerImg from "../../assets/images/banner.webp";

const PageBanner = ({ title, desc }) => {
  return (
    <div
      className="w-full min-h-[65vh] h-fit py-[1rem] bg-cover bg-center relative flex items-center justify-center"
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      <div className="absolute top-0 w-full h-full bg-white/90 dark:bg-secondary/90"></div>

      <div className="w-full translate-y-[15%]">
        <div data-aos="fade-up" className="wrapper text-center">
          <h1 className="heading-1 dark:text-white">{title}</h1>
          {desc && <p className="desc mt-3 max-w-[55rem] mx-auto dark:text-white">{desc}</p>}
        </div>
      </div>
    </div>
  );
};

export default PageBanner;
