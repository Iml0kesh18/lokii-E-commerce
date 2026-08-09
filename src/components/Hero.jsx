import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Button from "./Button";
import { Link } from "react-router-dom";

import laptopImage from "../assets/lokesh.png_remove.png";
import iphoneImage from "../assets/iphone.png";
import desktopImage from "../assets/desktop.png";

const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,

    customPaging: () => (
      <div className="w-3 h-3 rounded-full bg-gray-300 transition-all duration-300" />
    ),

    dotsClass: "slick-dots custom-dots",
  };

  
     const slides = [
  {
    title: "Powerful",
    subtitle: "Laptop Collection",
    description:
      "Experience uncompromised performance. High-fidelity laptops for professionals and creators.",
    image: laptopImage,
    buttonText: "Shop Collection",
    colorClass: "text-primary",
  },
  {
    title: "Latest",
    subtitle: "iPhone Series",
    description:
      "Beyond fast. Immerse yourself in the new era of speed and photography excellence.",
    image: iphoneImage,
    buttonText: "Explore iPhone",
    colorClass: "text-primary",
  },
  {
    title: "Ultimate",
    subtitle: "Desktop Setup",
    description:
      "Power redefined. The perfect balance of performance and aesthetics for your workspace.",
    image: desktopImage,
    buttonText: "View Desktops",
    colorClass: "text-primary",
  },
];

  return (
    <section className="relative overflow-hidden">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <div className="min-h-[650px] md:min-h-[700px] flex items-center">
              <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                  
                  {/* Text Section */}
                  <div className="flex-1">
                    <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
                      {slide.title}
                    </p>

                    <h1
                      className={`text-5xl md:text-7xl font-bold leading-tight ${slide.colorClass}`}
                    >
                      {slide.subtitle}
                    </h1>

                    <p className="mt-6 text-lg md:text-xl text-gray-500 max-w-xl leading-relaxed">
                      {slide.description}
                    </p>

                    <div className="mt-8">
                      <Link to="/shop">
                        <Button>{slide.buttonText}</Button>
                      </Link>
                    </div>
                  </div>

                  {/* Image Section */}
                  <div className="relative flex-1 flex justify-center items-center">
                    <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />

                    <img
                      src={slide.image}
                      alt={slide.subtitle}
                      className="h-[300px] md:h-[450px] w-auto object-contain drop-shadow-2xl animate-in zoom-in duration-1000"
                    />
                  </div>

                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .custom-dots {
              bottom: 30px !important;
            }

            .custom-dots li {
              margin: 0 4px !important;
            }

            .custom-dots li.slick-active div {
              background-color: var(--color-primary) !important;
              width: 24px !important;
            }
          `,
        }}
      />
    </section>
  );
};

export default Hero;