import React from "react";
import PageHeading from "../../components/PageHeading";

// Import icons from assets
import OrientedIcon from "../../assets/company/oriented.svg";
import FlexibilityIcon from "../../assets/company/flexibility.svg";
import DeliveryIcon from "../../assets/company/delivery.svg";
import ParametersIcon from "../../assets/company/parameters.svg";
import DesignIcon from "../../assets/company/design.svg";
import ResearchIcon from "../../assets/company/research.svg";
import ConsultingIcon from "../../assets/company/consulting.svg";

// Import product images
import Pro1 from "../../assets/company/pro_1.svg";
import Pro2 from "../../assets/company/pro_2.svg";
import Pro3 from "../../assets/company/pro_3.svg";
import Pro4 from "../../assets/company/pro_4.svg";
import Pro5 from "../../assets/company/pro_5.svg";

const Careers = () => {
  const strengths = [
    {
      id: 1,
      title: "Customer oriented",
      icon: OrientedIcon,
    },
    {
      id: 2,
      title: "Flexibility",
      icon: FlexibilityIcon,
    },
    {
      id: 3,
      title: "Fast delivery for items in stock",
      icon: DeliveryIcon,
    },
    {
      id: 4,
      title: "Unique parameters that cannot be found anywhere else on the market",
      icon: ParametersIcon,
    },
  ];

  const services = [
    {
      id: 1,
      title: "Custom design and custom solutions",
      icon: DesignIcon,
    },
    {
      id: 2,
      title: "Contract research and development",
      icon: ResearchIcon,
    },
    {
      id: 3,
      title: "Consulting",
      icon: ConsultingIcon,
    },
  ];

  const productImages = [Pro1, Pro2, Pro3, Pro4, Pro5];

  return (
    <div className="px-6 py-6">
      <PageHeading title="Careers" />

      {/* About Standa Ltd. Text */}
      <div className="mb-8">
        <p className="text-sm text-[#1a1a1a] leading-relaxed mb-4">
          Standa Ltd. was founded in Vilnius, Lithuania, in 1987, now employs
          over 190 people, and possesses an industrial base with CNC machinery.
          Standa's design department develops standard products (motorized
          stages, motion controllers, optical tables, etc.) and equipment for OEM
          customers. Examples are shown on the website. Standa has several laser
          product development laboratories.
        </p>
        <p className="text-sm text-[#1a1a1a] leading-relaxed mb-4">
          Standa continues to develop opto-mechanical components, modern motion
          control devices (direct drive positioners, hexapods), and diode-pumped
          lasers. Standa's skilled sales-engineer team collaborates with OEM
          customers to create products with specific mechanics, optics, and
          lasers. Standa products are distributed globally by over 25 companies.
          We hope customers realize their ideas through new products.
        </p>
      </div>

      {/* Our Strengths and Our Service Side by Side */}
      <div className="mb-8 flex flex-col lg:flex-row gap-8">
        {/* Our Strengths Section - Left */}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-[#025a70] mb-3">
            Our Strengths
          </h3>
          <div className="space-y-4">
            {strengths.map((strength) => (
              <div
                key={strength.id}
                className="flex items-center gap-3"
              >
                <img
                  src={strength.icon}
                  alt={strength.title}
                  className="w-10 h-10 flex-shrink-0"
                />
                <p className="text-sm text-[#1a1a1a] leading-relaxed">
                  {strength.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Service Section - Right */}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-[#025a70] mb-5">Our Service</h3>
          <div className="space-y-4">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex items-center gap-4"
              >
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-10 h-10 flex-shrink-0"
                />
                <p className="text-sm text-[#1a1a1a] leading-relaxed">
                  {service.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Concluding Text */}
      <div className="mb-8">
        <p className="text-sm text-[#1a1a1a] leading-relaxed">
          Company Standa and its partners from the Lithuanian Laser and Light
          Science and Technology Association have extensive scientific and
          technological potential, which allows developing and manufacturing
          innovative products of excellent quality.
        </p>
      </div>

      {/* Product Images */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-8">
        {productImages.map((image, index) => (
          <div
            key={index}
            className="aspect-square rounded-lg overflow-hidden hover:shadow-lg transition-all cursor-pointer"
          >
            <img
              src={image}
              alt={`Product ${index + 1}`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Careers;

