import icon1 from "../../../../public/icon1.png";
import icon2 from "../../../../public/icon2.png";
import icon3 from "../../../../public/icon3.png";
import icon4 from "../../../../public/icon4.png";

function About() {
  return (
    <section className="bg-[#FCE8E6] py-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Heading */}
        <h2 className="text-4xl font-bold text-gray-800 mb-12">How it works</h2>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center">
            <img src={icon1} alt="Search" className="w-20 h-20 mb-4" />
            <h6 className="text-xl font-semibold mb-2">
              <span className="text-dark-600 mr-1">1.</span> Search
            </h6>
            <p className="text-gray-600 text-sm max-w-[200px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center">
            <img src={icon2} alt="Choose" className="w-20 h-20 mb-4" />
            <h6 className="text-xl font-semibold mb-2">
              <span className="text-dark-600 mr-1">2.</span> Choose
            </h6>
            <p className="text-gray-600 text-sm max-w-[200px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center">
            <img src={icon3} alt="Pay" className="w-20 h-20 mb-4" />
            <h6 className="text-xl font-semibold mb-2">
              <span className="text-dark-600 mr-1">3.</span> Pay
            </h6>
            <p className="text-gray-600 text-sm max-w-[200px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            </p>
          </div>

          {/* Step 4 */}
          <div className="flex flex-col items-center text-center">
            <img src={icon4} alt="Enjoy" className="w-20 h-20 mb-4" />
            <h6 className="text-xl font-semibold mb-2">
              <span className="text-dark-600 mr-1">4.</span> Enjoy
            </h6>
            <p className="text-gray-600 text-sm max-w-[200px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
