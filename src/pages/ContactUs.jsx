import React, { lazy } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { companyDetails } from "../constant";
import { Link } from "react-router-dom";
const WebsiteHeader = lazy(() => import("../components/website/WebsiteHeader"));
const PageBanner = lazy(() => import("../components/website/PageBanner"));
const WebsiteFooter = lazy(() => import("../components/website/WebsiteFooter"));
const LeadForm = lazy(() => import("../components/LeadForm"));

const MapComponent = lazy(() => import("../components/website/MapComponent"));

const ContactUs = () => {
  return (
    <>
      <WebsiteHeader />
      <PageBanner title="Contact Us" />
      <div className="py-[3rem] bg-[#f1f1f1] dark:bg-secondary text-secondary dark:text-white">
        <div className="wrapper">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            <div
              data-aos="fade-up"
              className="flex flex-col gap-3 items-center justify-center rounded-xl p-5 bg-[#f1f1f1] dark:bg-tertiary"
            >
              <MapPin
                strokeWidth={2}
                size={40}
                className="text-primary inline min-w-5"
              />
              <span className="text-center font-medium">
                {companyDetails.address}
              </span>
            </div>
            <Link
              to={`mailto:${companyDetails.email}`}
              data-aos="fade-up"
              className="flex flex-col gap-3 items-center justify-center rounded-xl p-5 bg-[#f1f1f1] dark:bg-tertiary"
            >
              <Mail strokeWidth={2} size={40} className="text-primary inline" />
              <span className="text-center font-medium">
                {companyDetails.email}
              </span>
            </Link>
            <Link
              to={`tel:${companyDetails.phone}`}
              data-aos="fade-up"
              className="flex flex-col gap-3 items-center justify-center rounded-xl p-5 bg-[#f1f1f1] dark:bg-tertiary"
            >
              <Phone
                strokeWidth={2}
                size={40}
                className="text-primary inline"
              />
              <span className="text-center font-medium">
                {companyDetails.phone}
              </span>
            </Link>
          </div>
          <LeadForm />
        </div>
      </div>
      <div className="mt-[3rem] relative">
        <div
          data-aos="fade-up"
          className="p-7 flex gap-2 bg-[#f1f1f1] dark:bg-secondary absolute rounded-b-xl left-0 translate-x-1/2 sm:right-[2rem] sm:translate-x-0 top-0 z-10 text-secondary dark:text-white min-w-[22rem] max-w-[22rem]"
        >
          <MapPin strokeWidth={1.5} size={20} className="inline min-w-5 mt-1" />{" "}
          <span className="text-sm">{companyDetails.address}</span>
        </div>
        <MapComponent />
      </div>
      <WebsiteFooter />
    </>
  );
};

export default ContactUs;
