import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

const FooterSocials = () => {
  const iconClasses = "w-6 h-6 transition-colors duration-300";

  return (
    <ul className="flex space-x-4">
      <li>
        <a
          href="#"
          className="text-gray-400 hover:text-white"
          aria-label="Facebook"
        >
          <Facebook className={iconClasses} />
        </a>
      </li>
      <li>
        <a
          href="#"
          className="text-gray-400 hover:text-white"
          aria-label="Instagram"
        >
          <Instagram className={iconClasses} />
        </a>
      </li>
      <li>
        <a
          href="#"
          className="text-gray-400 hover:text-white"
          aria-label="Twitter"
        >
          <Twitter className={iconClasses} />
        </a>
      </li>
    </ul>
  );
};

export default FooterSocials;
