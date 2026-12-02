import React from 'react';

const CardFront = ({ data }) => {
  return (
    <div className="w-[600px] h-[400px] bg-cream relative border-4 border-maroon rounded-lg overflow-hidden shadow-2xl p-4 font-hindi flex flex-col justify-between">
      {/* Background Pattern/Header */}
      <div className="absolute top-0 left-0 w-full h-32 bg-maroon rounded-b-[50%] shadow-md flex flex-col items-center justify-center text-gold">
        <h1 className="text-3xl font-bold">।। श्री श्री 1008 ।।</h1>
        <h2 className="text-2xl font-bold mt-1">श्री साधु संत समाज कल्याण न्यास</h2>
        <p className="text-sm bg-gold text-maroon px-4 py-1 rounded-full mt-2 font-bold">सम्पूर्ण भारत</p>
      </div>

      {/* Rules Section */}
      <div className="mt-28 px-4 z-10">
        <div className="bg-maroon text-gold text-center py-1 rounded-md mb-4 text-xl font-bold border-2 border-gold">
          नियम एवं शर्तें
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm text-maroon-dark">
          <div className="flex gap-2">
            <span className="font-bold text-maroon">1.</span>
            <p>यह पहचान पत्र केवल न्यास के अधिकृत सदस्य की पहचान हेतु जारी किया गया है।</p>
          </div>
          <div className="flex gap-2">
            <span className="font-bold text-maroon">2.</span>
            <p>कार्ड का दुरुपयोग अथवा न्यास के नाम पर अनधिकृत कार्य करना प्रतिबंधित है।</p>
          </div>
          <div className="flex gap-2">
            <span className="font-bold text-maroon">3.</span>
            <p>सभी सदस्यों को साधु-संतों, गुरुजनों एवं सभी समर्थकों के प्रति सम्मान और सद्भावना बनाए रखनी होगी।</p>
          </div>
          <div className="flex gap-2">
            <span className="font-bold text-maroon">4.</span>
            <p>नियमों के उल्लंघन पर उचित जाँच के बाद पहचान पत्र निरस्त किया जा सकता है।</p>
          </div>
        </div>
      </div>

      {/* Footer & Signature */}
      <div className="flex justify-between items-end z-10 px-4 pb-2 mt-auto">
        <div className="text-center">
          <div className="w-32 border-b-2 border-maroon mb-1 h-8"></div>
          <p className="text-xs font-bold text-maroon">दस्त अधिकारी के हस्ताक्षर</p>
        </div>
        
        <div className="text-center">
           <p className="text-sm font-bold text-maroon">जारी करने की तिथि :</p>
           <div className="w-32 border-2 border-maroon rounded-md h-8 mt-1 flex items-center justify-center text-sm">
              {data.issueDate || "DD/MM/YYYY"}
           </div>
        </div>
      </div>

      {/* Decorative Corner (You can add your actual images as absolute positioned elements here) */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-maroon/20 to-transparent"></div>
    </div>
  );
};

export default CardFront;