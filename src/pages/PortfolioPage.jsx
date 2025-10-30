import React from "react";
const WebsiteHeader = React.lazy(() => import("../components/website/WebsiteHeader"));
const PageBanner = React.lazy(() => import("../components/website/PageBanner"));
const Portfolio = React.lazy(() => import("../components/Portfolio"));
const WebsiteFooter = React.lazy(() => import("../components/website/WebsiteFooter"));

const PortfolioPage = () => {
  return (
    <>
      <WebsiteHeader />
      <PageBanner title="Portfolio" desc="A selection of recent work and results." />
      <Portfolio page="full" />
      <WebsiteFooter />
    </>
  );
};

export default PortfolioPage;


