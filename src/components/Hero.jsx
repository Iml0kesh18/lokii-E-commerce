import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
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
      image: `${import.meta.env.BASE_URL}lokesh.png_remove.png`,
      buttonText: "Shop Collection",
      colorClass: "text-primary",
      link: "/shop",
    },
    {
      title: "Latest",
      subtitle: "iPhone Series",
      description:
        "Beyond fast. Immerse yourself in the new era of speed and photography excellence.",
      image: `${import.meta.env.BASE_URL}iphone.png`,
      buttonText: "Explore iPhone",
      colorClass: "text-primary",
      link: "/shop",
    },
    {
      title: "Ultimate",
      subtitle: "Desktop Setup",
      description:
        "Power redefined. The perfect balance of performance and aesthetics for your workspace.",
      image: `${import.meta.env.BASE_URL}desktop.png`,
      buttonText: "View Desktops",
      colorClass: "text-primary",
      link: "/shop",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <div className="min-h-[650px] md:min-h-[700px] flex items-center px-8 md:px-16 lg:px-24">

              {/* LEFT CONTENT */}
              <div className="flex-1">

                {/* TITLE */}
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-2">
                  {slide.title}
                </h1>

                {/* SUBTITLE */}
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-6">
                  {slide.subtitle}
                </h1>

                {/* DESCRIPTION */}
                <p className="text-gray-600 text-lg md:text-xl max-w-xl leading-relaxed mb-8">
                  {slide.description}
                </p>

                {/* BUTTON */}
                <Link
                  to={slide.link}
                  className="inline-block bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-black transition duration-300 shadow-lg"
                >
                  {slide.buttonText}
                </Link>

              </div>

              {/* RIGHT IMAGE */}
              <div className="relative flex-1 flex justify-center items-center">

                {/* Background Glow */}
                <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />

                {/* Product Image */}
                <img
                  src={slide.image}
                  alt={slide.subtitle}
                  className="h-[300px] md:h-[450px] w-auto object-contain drop-shadow-2xl"
                />

              </div>

            </div>
          </div>
        ))}
      </Slider>

      {/* SLIDER DOTS */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .custom-dots {
              bottom: 30px !important;
            }

            .custom-dots li {
              margin: 0 4px !important;
            }

            .custom-dots li button:before {
              color: #d1d5db !important;
              opacity: 1 !important;
            }

            .custom-dots li.slick-active button:before {
              color: #111827 !important;
              opacity: 1 !important;
            }
          `,
        }}
      />
    </section>
  );
};

export default Hero;