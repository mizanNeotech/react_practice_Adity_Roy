import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const Contact = () => {
  const [phone, setPhone] = useState("");

  return (
    <div className="min-h-screen bg-white px-6 pt-32 pb-20">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
        <p className="text-gray-600 mb-10">
          Please fill out the form below to get in touch with our team.
        </p>

        <form className="space-y-6">

          {/* First + Last Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="First Name"
              className="border rounded-lg px-4 py-3 w-full"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="border rounded-lg px-4 py-3 w-full"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              placeholder="name@example.com"
              className="border rounded-lg px-4 py-3 w-full"
            />
          </div>

          {/* Phone with country dropdown */}
          <div>
            <label className="block mb-1 font-medium">Phone Number</label>
            <PhoneInput
              country={"bd"}
              value={phone}
              onChange={setPhone}
              inputStyle={{
                width: "100%",
                height: "48px",
              }}
              containerStyle={{
                width: "100%",
              }}
            />
          </div>

          {/* Subject */}
          <div>
            <label className="block mb-1 font-medium">Subject</label>
            <input
              type="text"
              className="border rounded-lg px-4 py-3 w-full"
              placeholder="Subject"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block mb-1 font-medium">Message</label>
            <textarea
              rows="4"
              placeholder="Type your message here..."
              className="border rounded-lg px-4 py-3 w-full"
            />
          </div>

          {/* Checkbox */}
          <div className="flex items-start gap-2">
            <input type="checkbox" className="mt-1" />
            <p className="text-sm">
              I agree to the Terms and Conditions and Privacy Policy.
            </p>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg">
            Send Message
          </button>

        </form>
      </div>
    </div>
  );
};

export default Contact;
