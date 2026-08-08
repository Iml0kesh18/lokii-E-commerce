import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Button from "./Button";
import { Link } from "react-router-dom";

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
    customPaging: i => (
      <div className="w-3 h-3 mx-1 bg-zinc-300 rounded-full transition-all duration-300 hover:bg-primary active-dot:bg-primary" />
    ),
    dotsClass: "slick-dots custom-dots"
  };

  const slides = [
    {
      title: "Powerful",
      subtitle: "Laptop Collection",
      description: "Experience uncompromised performance. High-fidelity laptops for professionals and creators.",
      image: "./src/assets/lokesh.png_remove.png",
      buttonText: "Shop Collection",
      colorClass: "text-primary"
    },
    {
      title: "Latest",
      subtitle: "iPhone Series",
      description: "Beyond fast. Immerse yourself in the new era of speed and photography excellence.",
      image: "./iphone.png",
      buttonText: "Explore iPhone",
      colorClass: "text-primary"
    },
    {
      title: "Ultimate",
      subtitle: "Desktop Setup",
      description: "Power redefined. The perfect balance of performance and aesthetics for your workspace.",
      image: "./desktop.png",
      buttonText: "View Desktops",
      colorClass: "text-primary"
    }
  ];

  return (
    <section className="relative w-full bg-white overflow-hidden pb-12">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="flex flex-col gap-6 max-w-2xl text-center md:text-left">
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 leading-tight">
                  {slide.title} <br />
                  <span className={slide.colorClass}>{slide.subtitle}</span>
                </h1>
                <p className="text-lg md:text-xl text-zinc-600 max-w-lg leading-relaxed">
                  {slide.description}
                </p>
                <div className="flex justify-center md:justify-start pt-4">
                  <Link to="/shop" className="cursor-pointer">
                    <Button
                      text={slide.buttonText}
                      className="bg-zinc-900 text-white px-8 py-4 rounded-xl text-lg font-semibold hoverLift transition-all"
                    />
                  </Link>
                </div>
              </div>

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
        ))}
      </Slider>

      <style dangerouslySetInnerHTML={{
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
      `}} />
    </section>
  );
};

export default Hero;
