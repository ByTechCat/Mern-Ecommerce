import React from "react";
import Layout from "../components/Layout/Layout";

const Policy = () => {
  return (
    <Layout>
      <div className="bg-gradient-to-b from-[#fffaf6] to-white min-h-screen py-16 px-6">

        <div className="max-w-4xl mx-auto">

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-800 text-center mb-10 animate-fade-in">
            Privacy Policy
          </h1>

          {/* Card */}
          <div className="bg-white rounded-xl shadow-sm p-8 space-y-8 animate-slide-up">

            <section>
              <h2 className="text-xl font-semibold text-rose-400 mb-2">
                Information We Collect
              </h2>
              <p className="text-gray-600 leading-relaxed">
                When you place an order or contact us, we may collect basic
                information such as your name, email address, shipping address,
                and order details. This information helps us process orders and
                respond to inquiries.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-rose-400 mb-2">
                How We Use Your Information
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Your information is used only to process orders, communicate
                with you about purchases, and improve our services. We do not
                sell or share your personal information with third parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-rose-400 mb-2">
                Cookies
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Our website may use cookies to improve your browsing experience
                and remember basic preferences. These cookies do not collect
                sensitive personal information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-rose-400 mb-2">
                Contact Us
              </h2>
              <p className="text-gray-600 leading-relaxed">
                If you have questions about this policy, you can contact us
                through the contact page.
              </p>
            </section>

          </div>

        </div>

      </div>
    </Layout>
  );
};

export default Policy;