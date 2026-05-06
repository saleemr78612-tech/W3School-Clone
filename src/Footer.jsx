function Footer() {
  return (
    <div className="bg-[#282A35] text-white px-10 py-10">

      {/* Top Links */}
      <div className="flex justify-evenly mb-10 text-sm">

       <img className="w-11" src="/public/assets/logobg.png" alt="" />

        <p>PLUS</p>
        <p>SPACES</p>
        <p>GET CERTIFIED</p>
        <p>FOR TEACHERS</p>
        <p>BOOTCAMPS</p>
        <p>CONTACT US</p>
      </div>

      {/* Columns */}
      <div className="grid grid-cols-4 gap-5 text-sm text-center">

        {/* Column 1 */}
        <div>
          <h3 className="font-bold mb-3">Top Tutorials</h3>
          <p>HTML Tutorial</p>
          <p>CSS Tutorial</p>
          <p>JavaScript Tutorial</p>
          <p>Python Tutorial</p>
          <p>SQL Tutorial</p>
          <p>Bootstrap Tutorial</p>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="font-bold mb-3">Top References</h3>
          <p>HTML Reference</p>
          <p>CSS Reference</p>
          <p>JavaScript Reference</p>
          <p>SQL Reference</p>
          <p>Python Reference</p>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="font-bold mb-3">Top Examples</h3>
          <p>HTML Examples</p>
          <p>CSS Examples</p>
          <p>JavaScript Examples</p>
          <p>SQL Examples</p>
          <p>Python Examples</p>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="font-bold mb-3">Get Certified</h3>
          <p>HTML Certificate</p>
          <p>CSS Certificate</p>
          <p>JavaScript Certificate</p>
          <p>Python Certificate</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-xs mt-10 text-gray-300">
        <p>
          W3Schools is optimized for learning and training. Examples might be simplified to improve reading.
        </p>

        <p className="mt-2">
          Copyright © 1999-2026 W3Schools
        </p>
      </div>

    </div>
  );
}

export default Footer;