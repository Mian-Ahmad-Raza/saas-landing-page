// import { socials } from "../constants/index.jsx";

// const Footer = () => {
//   return (
//     <footer>
//       <div className="container py-10">
//         <div className="flex w-full max-md:flex-col">
//           <div className="small-compact flex flex-1 flex-wrap items-center justify-center gap-5">
//             <p className="opacity-70">Copyright, Mian Ahmad Raa</p>
//           </div>
//           <div className="flex items-center justify-center sm:ml-auto">
//             <p className="legal-after relative mr-9 text-p5 transition-all duration-500 hover:text-p1">
//               Privacy Policy
//             </p>
//             <p className="text-p5 transition-all duration-500 hover:text-p1">
//               Terms of Use
//             </p>
//           </div>

//           <ul className="flex flex-1 justify-center gap-3 max-md:mt-10 md:justify-end">
//             {socials.map(({ id, url, icon, title }) => (
//               <li key={id}>
//                 <a href={url} className="social-icon">
//                   <img
//                     src={icon}
//                     alt={title}
//                     className="size-1/3 object-contain"
//                   />
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </footer>
//   );
// };
// export default Footer;
import { socials } from "../constants/index.jsx";

const Footer = () => {
  return (
    <footer className="bg-s1 text-white">
      <div className="container py-10">
        {/* Footer Content */}
        <div className="flex w-full max-md:flex-col">
          {/* Copyright Section */}
          <div className="small-compact flex flex-1 flex-wrap items-center justify-center gap-5">
            <p className="opacity-70 hover:opacity-100 transition-opacity duration-300 ease-in-out">
              &copy; {new Date().getFullYear()} MA RAZA
            </p>
          </div>

          {/* Privacy and Terms Links */}
          <div className="flex items-center justify-center sm:ml-auto">
            <p className="legal-after relative mr-9 text-p5 transition-all duration-500 ease-in-out hover:text-p1 hover:underline">
              Privacy Policy
            </p>
            <p className="text-p5 transition-all duration-500 ease-in-out hover:text-p1 hover:underline">
              Terms of Use
            </p>
          </div>

          {/* Social Media Links */}
          <ul className="flex flex-1 justify-center gap-3 max-md:mt-10 md:justify-end">
            {socials.map(({ id, url, icon, title }) => (
              <li key={id} className="group">
                <a
                  href={url}
                  className="social-icon flex items-center justify-center rounded-half border-2 border-p5 bg-s3 p-2 hover:bg-p1 hover:border-p1 transition-all duration-300 ease-in-out"
                >
                  <img
                    src={icon}
                    alt={title}
                    className="size-1/3 object-contain group-hover:scale-110 transform transition-transform duration-300 ease-in-out"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Bottom Decoration */}
      <div className="mt-6 border-t border-s3 pt-4 text-center text-sm text-gray-400">
        <p className="hover:text-white transition-all duration-300">
          Made with ❤️ by Mian Ahmads Raza
        </p>
      </div>
    </footer>
  );
};

export default Footer;
