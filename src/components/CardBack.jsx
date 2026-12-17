import React from "react";
import { User, Home, Phone, Flag, Shield } from "lucide-react"; // Icons

const CardBack = ({ data }) => {
  return (
    <div className="w-[600px] h-[400px] bg-cream relative border-4 border-maroon rounded-lg overflow-hidden shadow-2xl p-6 font-hindi flex gap-6">
      {/* Photo Section */}
      <div className="flex h-40 w-32 items-center justify-center overflow-hidden rounded border-2 border-[#b8860b] bg-[#fffaf0] text-center text-xs">
        {data.photo ? (
          <img
            src={data.photo}
            alt={data.name ? `${data.name} की फोटो` : "सदस्य की फोटो"}
            className="h-full w-full object-contain"
          />
        ) : (
          <span>पासपोर्ट साइज फोटो यहाँ लगाएँ</span>
        )}
      </div>

      {/* Details Section */}
      <div className="w-2/3 mt-8 flex flex-col gap-3">
        {/* Detail Row Component */}
        {[
          { icon: <User size={18} />, label: "नाम", value: data.name },
          {
            icon: <Shield size={18} />,
            label: "गुरु का नाम",
            value: data.guruName,
          },
          { icon: <Home size={18} />, label: "पता", value: data.address },
          {
            icon: <Phone size={18} />,
            label: "मोबाइल नम्बर",
            value: data.mobile,
          },
          {
            icon: <Shield size={18} />,
            label: "सम्प्रदाय",
            value: data.sampraday,
          },
          { icon: <Flag size={18} />, label: "अखाड़ा", value: data.akhada },
        ].map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="bg-maroon text-gold p-1.5 rounded-full">
              {item.icon}
            </div>
            <div className="bg-maroon text-gold-light text-sm px-3 py-1 rounded-md w-28 text-center font-bold">
              {item.label}
            </div>
            <span className="text-maroon font-bold mr-2">:</span>
            <div className="flex-1 border-b-2 border-dotted border-gray-400 text-maroon pb-1">
              {item.value || "____________________"}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Banner */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-cream border-2 border-gold px-6 py-1 rounded-full text-maroon text-sm font-bold shadow-md">
        सेवा, समर्पण, सद्भावना और समाज कल्याण के लिए प्रतिबद्ध!
      </div>
    </div>
  );
};

export default CardBack;
