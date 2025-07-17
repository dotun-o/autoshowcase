"use client";

import CustomButton from "@/components/CustomButton";
import Image from "next/image";

const Hero = () => {
  const handleScroll = () => {}
  
  return (
    <div className="hero">
      <div className="flex-1 pt-36 padding-x">
        <h1 className="hero__title">View car information quickly and easily.</h1>
        <h2 className="hero__subtitle">Get the facts that you need to make an informed decision in the car buying process. Or just browse because you like cars. We do too.</h2>
        <CustomButton
          title="Explore Cars"
          containerStyles="bg-blue-500 text-white rounded-full mt-30"
          handleClick={handleScroll}
        />
        <div className="hero__image-container">
          <div className="hero__image">
            <Image
              src="/hero.png"
              alt="Hero Image"
              fill
              className="object-contain"
            />
            <div className="hero__image-overlay" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;