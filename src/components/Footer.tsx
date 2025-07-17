import Image from "next/image";

import { footerLinks} from "@/constants";

const Footer = () => {
  return (
    <footer className="flex flex-col text-black mt-5 border-t border-gray-100">
      <div className="flex max-md:flex-col flex-wrap justify-between gap-5 sm:px-16 px-6 py-10">
        <div className="flex flex-col justify-start items-start gap-6">
          <Image
            src="/logo.svg"
            alt="Auto Showcase Logo"
            width={118}
            height={18}
            className="object-contain"
          />
          <p className="text-base text-gray-700">&copy; {(new Date()).getFullYear()} Auto Showcase by <a href="https://dotun.me" target="_blank">Dotun</a></p>
        </div>

        <div className="footer__links">
          {footerLinks.map(l => <span key={l.title}>{l.title}</span>)}
        </div>
      </div>
      Footer
    </footer>
  );
}

export default Footer;
