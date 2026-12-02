import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <p className="text-xl font-extrabold text-white">ShopStudio</p>
          <p className="text-sm mt-2 text-gray-400">
            Quality products, free delivery and Cash on Delivery across
            Pakistan.
          </p>
        </div>

        <div>
          <p className="font-semibold text-white mb-3">Help</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/contact" className="hover:text-white">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/policy/shipping" className="hover:text-white">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link to="/policy/returns" className="hover:text-white">
                Returns & Refunds
              </Link>
            </li>
            <li>
              <Link to="/policy/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white mb-3">Shop</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-white">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:text-white">
                Wishlist
              </Link>
            </li>
            <li>
              <Link to="/orders" className="hover:text-white">
                My Orders
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} ShopStudio. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;