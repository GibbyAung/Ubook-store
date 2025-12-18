import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#FFFDE7] dark:bg-[#0F172A] transition-colors duration-500">
      {/* Animated blobs with Brand Colors: Green, Yellow, Red */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#2E7D32] rounded-full mix-blend-multiply filter blur-[140px] opacity-[0.07] animate-blob"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#FBC02D] rounded-full mix-blend-multiply filter blur-[140px] opacity-[0.12] animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-[20%] w-[600px] h-[600px] bg-[#E53935] rounded-full mix-blend-multiply filter blur-[140px] opacity-[0.07] animate-blob animation-delay-4000"></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] brightness-100 contrast-150"></div>
    </div>
  );
};

export default Background;