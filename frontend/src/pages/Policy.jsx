import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const policies = {
  shipping: {
    title: "Shipping Policy",
    sections: [
      {
        heading: "Delivery Time",
        text: "Orders are delivered within 3 to 7 working days across Pakistan. Major cities usually receive orders sooner.",
      },
      {
        heading: "Delivery Charges",
        text: "Delivery is free on every order.",
      },
      {
        heading: "Order Tracking",
        text: "You can follow your order status (Pending, Shipped, Delivered) from the My Orders page after logging in.",
      },
    ],
  },
  returns: {
    title: "Return & Refund Policy",
    sections: [
      {
        heading: "Return Window",
        text: "You can request a return within 7 days of receiving your order if the item is unused and in its original packaging.",
      },
      {
        heading: "Damaged or Wrong Items",
        text: "If you receive a damaged or incorrect item, contact us within 48 hours with your order number and we will replace it or refund you.",
      },
      {
        heading: "Refunds",
        text: "Since we offer Cash on Delivery, approved refunds are returned by bank transfer or mobile wallet within 5 to 7 working days.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      {
        heading: "Information We Collect",
        text: "We collect your name, email, delivery address and phone number only to create your account and deliver your orders.",
      },
      {
        heading: "How We Protect Your Data",
        text: "Passwords are stored in encrypted form and we never share your personal information with third parties for marketing.",
      },
      {
        heading: "Contact",
        text: "If you want your data corrected or deleted, please reach us through the Contact page.",
      },
    ],
  },
};

function Policy() {
  const { type } = useParams();
  const policy = policies[type];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-10">
        {policy ? (
          <>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">
              {policy.title}
            </h1>
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-6">
              {policy.sections.map((s) => (
                <div key={s.heading}>
                  <h2 className="font-bold text-gray-900 mb-1">{s.heading}</h2>
                  <p className="text-gray-600">{s.text}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
            <h1 className="text-xl font-semibold text-gray-900">
              Page not found
            </h1>
            <Link to="/" className="text-purple-600 mt-3 inline-block">
              Go to Home
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Policy;