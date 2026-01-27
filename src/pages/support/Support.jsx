import React from "react";
import PageHeading from "../../components/PageHeading";
import Download from "../../assets/customer_support/download.svg";

const Support = () => {
  return (
    <div className="px-6 py-6">
      {/* Header Section */}
      <div>
        <PageHeading title="Customer Support" />
        {/* Content */}
        <p className="text-text-primary leading-relaxed mb-6">
              Standa gives guarantee to its products for 12 months period after
              delivery. Under guarantee is to be considered those products,
              which are not working properly through fault of producer. If the
              product was damaged by customer Standa is ready to repair it for
              appropriate payment beforehand agreed between Standa and customer.
              Standa reserves right to evaluate damage reparement itself. Standa
              gives guarantee to its products for 12 months period after
              delivery. Under guarantee is to be considered those products,
              which are not working properly through fault of producer. If the
              product was damaged by customer Standa is ready to repair it for
              appropriate payment beforehand agreed between Standa and customer.
              Standa reserves right to evaluate damage reparement itself.
            </p>
            <p className="text-text-primary leading-relaxed mb-8">
              Free software products developed by Standa could be downloaded
              from this website. If the customer has lost his copy of purchased
              Standa software product, he/ she should apply to Standa sales
              engineers staff or fill in the form "Request Support" with request
              to resend it indicating the date of order or in best case order
              number and date. If any questions appear halting customer support
              by Standa please apply to Standa by e-mail. Free software products
              developed by Standa could be downloaded from this website. If the
              customer has lost his copy of purchased Standa software product,
              he/ she should apply to Standa sales engineers staff or fill in
              the form "Request Support" with request to resend it indicating
              the date of order or in best case order number and date. If any
              questions appear halting customer support by Standa please apply
              to Standa by e-mail.
            </p>

        {/* Download Catalog Button */}
        <button className="flex items-center gap-4 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors duration-200 shadow-md hover:shadow-lg">
          {/* <Download size={20} /> */}
          <span className="font-medium">Download Catalog</span>
          <img src={Download} alt="Download Icon" className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default Support;
