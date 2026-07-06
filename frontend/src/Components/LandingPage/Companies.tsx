import { companies } from "../../Data/Data";


const Companies = () => {

    return <div className="mt-20 pb-5 overflow-hidden px-2">
      <div className="text-4xl text-center font-semibold text-mine-shaft-100">Trusted By<span className="text-bright-sun-400"> 1000+ </span>
      Companies</div>
      <div className="overflow-hidden mt-10">
        <div className="flex gap-4 sm:gap-6 animate-marquee w-max">
          {
            companies.map((company, index) =>( <div key={index} className="mx-4 px-4 py-2 hover:bg-mine-shaft-900 rounded-xl transition-all duration-300 cursor-pointer">
              <img src={`/Companies/${company}.png`} alt={company} className="h-10 object-contain" />
            </div>
          ))}
        </div>
      </div>
    </div>
  
    
};
      
export default Companies;