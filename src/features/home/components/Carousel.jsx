import bg from "../../../../public/bg.jpg"
import button1 from "../../../../public/button1.png"
import button2 from "../../../../public/button2.png"
import rightarrow from "../../../../public/rightarrow.png"
import rightarrow2 from "../../../../public/rightarrow2.png"
function Carousel(){

    return(
 <div className="relative w-full h-[600px]">
      {/* Background Image */}
      <img
        src={bg}
        alt="Banner"
        className="w-full h-full object-cover brightness-75"
      />

      {/* Centered Text + Buttons */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
        <h1 className="text-7xl  mb-4 drop-shadow-lg">
          Best food for
          <br></br> your taste
        </h1>
        <p className="max-w-2xl text-lg mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,<br/> sed do eiusmod tempor incididunt ut labore et <br/> dolore magna aliqua
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
         <div className="relative" >
            <img  src={button1}/>
            <img className="absolute left-45 bottom-6" src={rightarrow}/>
         </div>
         <div className="relative" >
            <img src={button2}/>
            <img  className="absolute left-45 bottom-6" src={rightarrow2}/>
         </div>
        </div>
      </div>
    </div>
  );

    
}
export default Carousel;