import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#262626] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="Logo" className="w-10 h-10 rounded-lg bg-white/10 p-1" />
              <span className="text-lg">Namkham <strong className="text-yellow-500 font-extrabold">Academy</strong></span>
            </div>
            <p className="text-gray-500 text-sm">Empowering students through quality English education in Namkham, Shan State, Myanmar.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-500">
              <Link href="/" className="hover:text-yellow-500"><i className="fas fa-home w-4 mr-2"></i>Home</Link>
              <Link href="/about" className="hover:text-yellow-500"><i className="fas fa-info-circle w-4 mr-2"></i>About Us</Link>
              <Link href="/courses" className="hover:text-yellow-500"><i className="fas fa-book w-4 mr-2"></i>Courses</Link>
              <Link href="/teachers" className="hover:text-yellow-500"><i className="fas fa-users w-4 mr-2"></i>Teachers</Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">More</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-500">
              <Link href="/articles" className="hover:text-yellow-500"><i className="fas fa-newspaper w-4 mr-2"></i>News & Articles</Link>
              <Link href="/gallery" className="hover:text-yellow-500"><i className="fas fa-images w-4 mr-2"></i>Gallery</Link>
              <Link href="/contact" className="hover:text-yellow-500"><i className="fas fa-envelope w-4 mr-2"></i>Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-[#1A1A1A] border border-[#262626] rounded-full flex items-center justify-center text-gray-500 hover:bg-yellow-500 hover:text-black hover:border-yellow-500 transition" title="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-[#1A1A1A] border border-[#262626] rounded-full flex items-center justify-center text-gray-500 hover:bg-yellow-500 hover:text-black hover:border-yellow-500 transition" title="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-[#1A1A1A] border border-[#262626] rounded-full flex items-center justify-center text-gray-500 hover:bg-yellow-500 hover:text-black hover:border-yellow-500 transition" title="Telegram">
                <i className="fab fa-telegram"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-[#262626] pt-6 flex flex-col md:flex-row justify-between gap-4 text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Namkham Academy. All rights reserved.</p>
          <p>Founded by Sai Lurn Kham | Managed by Sai Aik Kwan</p>
        </div>
      </div>
    </footer>
  );
}