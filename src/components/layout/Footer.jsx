import { Icon } from "@iconify/react";
import LogoLight from "../../assets/logos/logo_light.svg";
import BlackSharps from "../../assets/footer/black_sharps.svg";
import WhiteSharps from "../../assets/footer/white_sharps.svg";

import Call from "../../assets/footer/call.svg";
import Email from "../../assets/footer/mail.svg";
import Location from "../../assets/footer/location.svg";
import Facebook from "../../assets/footer/facebook.svg";
import Youtube from "../../assets/footer/youtube.svg";
import Linkedin from "../../assets/footer/linkedin.svg";
import PDF from "../../assets/footer/pdf.svg";

export default function Footer() {
  return (
    <footer className="border-t relative overflow-hidden mx-auto bg-[#025a70] text-white">
      {/* Decorative Background Shapes */}
      {/* Black Sharps - Top Right */}
      <div className="absolute top-0 right-0  pointer-events-none w-96 h-96">
        <img src={BlackSharps} alt="" className="w-full h-full object-cover" />
      </div>

      {/* White Sharps - Bottom Left */}
      <div className="absolute bottom-0 left-0  pointer-events-none w-72 h-72">
        <img src={WhiteSharps} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="px-40 py-6 relative z-10">
        <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info - Left Column */}
          <div className="">
            <div className="flex items-center gap-3 mb-4">
              {/* <img src={LogoLight} alt="PulsedLabs" className="" /> */}
              <img
                src={LogoLight}
                alt="PulsedLabs"
                className="h-12 md:h-16 w-auto"
              />
            </div>
            <p className="text-sm opacity-90 leading-relaxed mb-4">
              Optical engineering machinery provides ultra-precise measurement
              and inspecting using advanced optics, ensuring accuracy,
              reliability, and efficiency for high-precision industrial
              applications.
            </p>
            <button className="px-4 py-2 mt-8 rounded text-xs font-semibold text-black bg-white transition-all hover:opacity-90 flex items-center gap-2 border border-white">
              <img src={PDF} alt="pdf" className="w-5 h-5" />
              Download Catalog
            </button>
          </div>

          {/* Quick Links - Middle Column */}
          <div className="flex justify-center">
            <div>
              <h3 className="font-bold text-base mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-sm opacity-90 hover:opacity-100 transition-all"
                  >
                    Products
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm opacity-90 hover:opacity-100 transition-all"
                  >
                    Short Representation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm opacity-90 hover:opacity-100 transition-all"
                  >
                    Pulsed Videos
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm opacity-90 hover:opacity-100 transition-all"
                  >
                    Terms & Condition
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm opacity-90 hover:opacity-100 transition-all"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info - Right Column */}
          <div className="flex mx-auto">
            <div>
              <h3 className="font-bold text-base mb-4">Contact Us</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center">
                    <img src={Call} alt="call" className="w-8 h-8" />
                  </div>
                  <span className="text-sm opacity-90">+123 958 7890</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1">
                    <img src={Email} alt="email" className="w-8 h-8" />
                  </div>
                  <span className="text-sm opacity-90 break-all">
                    pulsedlabs007@gmail.com
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1">
                    <img src={Location} alt="location" className="w-8 h-8" />
                  </div>
                  <span className="text-sm opacity-90">
                    Lorem ipsum is typically a corrupted version
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-xs opacity-75">© 2024 | All Rights Reserved</p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-8 h-8 rounded-full flex items-center justify-center opacity-90 hover:opacity-100 transition-all"
              title="Facebook"
            >
              <img src={Facebook} alt="facebook" className="w-8 h-8" />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full flex items-center justify-center opacity-90 hover:opacity-100 transition-all"
              title="Instagram"
            >
              <img src={Youtube} alt="Youtube" className="w-8 h-8" />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full flex items-center justify-center opacity-90 hover:opacity-100 transition-all"
              title="LinkedIn"
            >
              <img src={Linkedin} alt="linkedin" className="w-8 h-8" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
