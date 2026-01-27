import React from "react";
import PageHeading from "../../components/PageHeading";
import Email from "../../assets/contact_us/mail.svg";
import Call from "../../assets/contact_us/call.svg";
import Location from "../../assets/contact_us/location.svg";
import Global from "../../assets/contact_us/global.svg";

const Contact = () => {
  return (
    <section className="px-6 py-6">
      {/* ===== HEADER ===== */}
      <PageHeading title="Main Office" />

      <div>
        {/* ===== TWO COLUMN GRID ===== */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 mb-8">
          {/* ===== LEFT COLUMN ===== */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-[#025a70]">
              MAIN OFFICE : <span className="text-black">Standa Ltd.</span>
            </h3>

            <ul className="space-y-4 text-[#313131]">
              <li className="flex items-start gap-4">
                <img src={Location} alt="location" className="w-8 h-8 flex-shrink-0" />
                <span className="text-sm">Kalvariju str. 125-2, LT-08221 Vilnius, Lithuania</span>
              </li>

              <li className="flex items-center gap-4">
                <img src={Call} alt="call" className="w-8 h-8 flex-shrink-0" />
                <span className="text-sm">+370-5-2651474</span>
              </li>

              <li className="flex items-center gap-4">
                <img src={Email} alt="email" className="w-8 h-8 flex-shrink-0" />
                <span className="text-sm">sales@standa.LT</span>
              </li>
            </ul>
          </div>

          {/* ===== RIGHT COLUMN ===== */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-[#025a70]">
              MAILING ADDRESS
            </h3>

            <ul className="space-y-4 text-[#313131]">
              <li className="flex items-start gap-4">
                <img src={Location} alt="location" className="w-8 h-8 flex-shrink-0" />
                <span className="text-sm">P.O. Box 2684 LT-03001 Vilnius 9 P.O., Lithuania</span>
              </li>

              <li className="flex items-center gap-4">
                <img src={Call} alt="call" className="w-8 h-8 flex-shrink-0" />
                <span className="text-sm">+370-5-2651483</span>
              </li>

              <li className="flex items-center gap-4">
                <img src={Email} alt="email" className="w-8 h-8 flex-shrink-0" />
                <span className="text-sm">sales@standa.LT</span>
              </li>

              <li className="flex items-center gap-4">
                <img src={Global} alt="global" className="w-8 h-8 flex-shrink-0" />
                <span className="text-sm">www.standa.LT</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ===== ATTENTION BOX ===== */}
        <div className="">
          <h4 className="text-lg font-semibold mb-3 text-[#025A70]">
            ATTENTION!
          </h4>

          <p className="text-sm leading-7 text-[#3C3B3B]">
            Beginning from the 1st of September 2021 Standa Ltd. company
            registered address was changed to Kalvariju str. 125-2, LT-08221
            Vilnius, Lithuania. Company's headquarters has moved to new office
            at a different location within Vilnius.
          </p>

          <p className="text-sm leading-7 text-[#3C3B3B]">
            All other company data: name, phone numbers, bank details remain
            unchanged. Former main office address (obsolete)
          </p>

          <address className="not-italic font-semibold text-sm leading-6 text-[#1a1a1a]">
            <br />
            Standa Ltd.
            <br />
            <span className="text-[#666666]">
              Svitrigailos 4-39, LT-03222 Vilnius,<br /> Lithuania</span>
          </address>
        </div>
      </div>
    </section>
  );
};

export default Contact;
