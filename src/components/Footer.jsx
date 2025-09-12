
const Footer = ({ compact = false }) => {
  if (compact) {
    return (
      <footer className="bg-slate-600 text-gray-400 py-3 px-4 md:px-0">
        <div className="container mx-auto flex flex-col items-center justify-center">
          <p className="text-sm font-semibold text-gray-300">© {new Date().getFullYear()} Fitness Hub. All Rights Reserved.</p>
        </div>
      </footer>
    );
  }
  return (
    <footer className="bg-slate-600 text-gray-400 pt-12 pb-8 px-4 md:px-0">
      <div className="container mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-10">
        {/* Address & Info */}
        <div className="md:w-1/2 text-center md:text-left mb-8 md:mb-0">
          <h3 className="text-2xl font-bold text-white mb-3">Fitness Hub</h3>
          <p className="mb-2 font-semibold flex items-center justify-center md:justify-start gap-3">
            {/* Beautiful Address Icon */}
            <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.418 0-8-4.03-8-9.01C4 7.134 7.134 4 12 4s8 3.134 8 7.99C20 16.97 16.418 21 12 21z" />
              <circle cx="12" cy="11" r="3" stroke="currentColor" strokeWidth="1.5" fill="white" />
            </svg>
            123 Main Street, Downtown, New York
          </p>
          <p className="mb-2 font-semibold flex items-center justify-center md:justify-start gap-3">
            {/* Beautiful Phone Icon */}
            <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 7.008 5.742 12.75 12.75 12.75.966 0 1.75-.784 1.75-1.75v-2.25a1.75 1.75 0 00-1.75-1.75h-1.5a.75.75 0 01-.75-.75v-2.25a.75.75 0 01.75-.75h1.5a1.75 1.75 0 001.75-1.75V6.75c0-.966-.784-1.75-1.75-1.75H6.75A1.75 1.75 0 005 6.75v2.25c0 .966.784 1.75 1.75 1.75h1.5a.75.75 0 01.75.75v2.25a.75.75 0 01-.75.75h-1.5A1.75 1.75 0 015 17.25v2.25c0 .966.784 1.75 1.75 1.75z" />
            </svg>
            (123) 456-7890
          </p>
          <p className="mb-2 font-semibold flex items-center justify-center md:justify-start gap-3">
            {/* Beautiful Email Icon */}
            <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75m19.5 0v.243a2.25 2.25 0 01-.66 1.591l-7.5 7.5a2.25 2.25 0 01-3.18 0l-7.5-7.5A2.25 2.25 0 012.25 6.993V6.75" />
            </svg>
            info@fitnesshub.com
          </p>
          <p className="text-gray-500 mt-4 font-semibold">
            © {new Date().getFullYear()} Fitness Hub. All Rights Reserved.
          </p>
        </div>
        {/* Google Map */}
        <div className="md:w-1/2 flex justify-center">
          <div className="rounded-lg overflow-hidden shadow-lg w-full max-w-xl h-80 border-4 border-gray-700">
            <iframe
              title="Fitness Hub Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.0000000000005!2d67.001111!3d24.860735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2zMjTCsDUxJzM4LjYiTiA2N8KwMDAnMDQuMCJF!5e0!3m2!1sen!2s!4v1690000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;