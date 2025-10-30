import React from "react";
// Removed static PNG icons in favor of SVG components
import bannerImg from "../assets/images/banner.webp";
import aboutImg from "../assets/images/aboutus-img3.webp";
import { Link } from "react-router-dom";
import SubHeading from "../components/SubHeading";
import MobileAppIcon from "../components/icons/MobileAppIcon";
import ConsultingIcon from "../components/icons/ConsultingIcon";
import WebDevIcon from "../components/icons/WebDevIcon";
import bannerVid from "../assets/banner.mp4";
const WebsiteHeader = React.lazy(() =>
  import("../components/website/WebsiteHeader")
);
const TrustWorthySection = React.lazy(() =>
  import("../components/TrustWorthySection")
);
const Portfolio = React.lazy(() => import("../components/Portfolio"));
const Testimonials = React.lazy(() => import("../components/Testimonials"));
const JoinHappyCustomers = React.lazy(() =>
  import("../components/JoinHappyCustomers")
);
const WebsiteFooter = React.lazy(() =>
  import("../components/website/WebsiteFooter")
);
const AllServices = React.lazy(() =>
  import("../components/website/AllServices")
);
const OurValue = React.lazy(() => import("../components/website/OurValue"));
const WhyChooseUs = React.lazy(() => import("../components/WhyChooseUs"));
const LeadForm = React.lazy(() => import("../components/LeadForm"));

const Home = () => {
  return (
    <>
      <WebsiteHeader />
      <section className="h-screen w-full relative text-secondary dark:text-white bg-[#f1f1f1] dark:bg-secondary">
        {/* <div className="absolute top-0 w-full h-full bg-secondary/90"></div> */}
        {/* <img
          loading="lazy"
          src={bannerImg}
          srcset={`${bannerImg} 400w, 
          ${bannerImg} 800w, 
          ${bannerImg} 1200w`}
          sizes="(max-width: 600px) 200px, 
         (max-width: 1200px) 800px, 
         1200px"
          class="w-full h-full absolute -z-10 object-cover object-center"
          alt=""
        /> */}
        <video
          src={bannerVid}
          title="Banner"
          className="w-full h-full absolute z-10 object-cover object-center"
          allowFullScreen
          autoPlay
          controls={false}
          playsInline
        />
        <div
          data-aos="fade-up"
          className="wrapper text-center flex flex-col gap-5 justify-center items-center h-full relative z-10"
        >
          <p className="sub-heading !text-white/70">Welcome to</p>
          <h1 className="heading text-stroke">Akny Labs</h1>
          <p className="sub-heading !text-white/70">
            AI Meets Integrity - Empowering Innovation with Intelligence
          </p>
        </div>
      </section>
      <div
        data-aos="fade-up"
        className="md:-mt-[7rem] py-[2rem] relative z-10 max-w-6xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-3 gap-5"
      >
        <div className="bg-[#f1f1f1] dark:bg-secondary rounded-lg p-5 border border-white/40">
          <div className="flex items-center gap-3 mb-4">
            <MobileAppIcon
              className="w-[3rem] object-contain dark:text-white"
              width={50}
              height={50}
            />
            <p className="text-lg leading-tight font-medium dark:text-white">
              Mobile App Development
            </p>
          </div>
          <p className="desc">
            Achieve Mobile Supremacy through Custom App Development Solutions
          </p>
        </div>
        <div className="bg-[#f1f1f1] dark:bg-secondary rounded-lg p-5 border border-white/40">
          <div className="flex items-center gap-3 mb-4">
            <ConsultingIcon
              className="w-[3rem] object-contain dark:text-white"
              width={50}
              height={50}
            />
            <p className="text-lg leading-tight font-medium dark:text-white">
              IT Consulting & Strategy
            </p>
          </div>
          <p className="desc">
            Connect IT and Business for Unparalleled Success with Our Expert
            Consulting, Aligning IT and Growth
          </p>
        </div>
        <div className="bg-[#f1f1f1] dark:bg-secondary rounded-lg p-5 border border-white/40">
          <div className="flex items-center gap-3 mb-4">
            <WebDevIcon
              className="w-[3rem] object-contain dark:text-white"
              width={50}
              height={50}
            />
            <p className="text-lg leading-tight font-medium dark:text-white">Web Development</p>
          </div>
          <p className="desc">
            Our full-stack development services provideend - to -end solutions
          </p>
        </div>
      </div>
      <section className="wrapper py-[3rem] text-secondary dark:text-white bg-[#f1f1f1] dark:bg-secondary">
        <div className="grid lg:grid-cols-2 gap-10 mt-7">
          <div data-aos="fade-up" className="hidden lg:block h-full">
            <img
              loading="lazy"
              src={aboutImg}
              width="600"
              height="600"
              className="object-cover h-full rounded-lg"
              alt=""
            />
          </div>
          <div
            data-aos="fade-up"
            className="flex h-full items-center lg:items-start flex-col gap-7"
          >
            <div className="flex flex-col items-center lg:items-start gap-5 text-center lg:text-start">
              <SubHeading heading="About Us" />
              <div
                data-aos="fade-up"
                className="h-[20em] sm:h-[25rem] lg:hidden mb-4 w-full"
              >
                <img
                  loading="lazy"
                  src={aboutImg}
                  width="200"
                  height="200"
                  className="object-cover h-full rounded-lg w-full"
                  alt=""
                />
              </div>
              <h2 className="heading-2 max-w-[60rem] mx-auto">
                Transforming Visions into Reality
              </h2>
              <p className="desc">
                At <b>Akny Labs</b>, we leverage the transformative power of
                artificial intelligence to catalyze remarkable change across
                industries. Our unwavering commitment to transparency and
                reliability is what truly sets us apart in a crowded market
                place .We empower organizations with cutting-edge AI
                technologies that elevate data-driven insights, streamline
                complex processes, and ignite strategic growth.
                <br />
                <br />
                Our innovative solutions are designed not just to meet the
                demands of today but to anticipate the challenges of tomorrow,
                ensuring that your business stays ahead of the curve.
              </p>
            </div>
            <div className="w-fit mt-4 justify-center lg:justify-start">
              <Link to="/about-us" className="primary-btn">
                Know More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AllServices />
      <TrustWorthySection />
      <OurValue />
      <Portfolio />
      <WhyChooseUs />
      <Testimonials />
      <JoinHappyCustomers />
      <LeadForm />
      <WebsiteFooter />
    </>
  );
};

export default Home;
