import Companies from "../Components/LandingPage/Companies";
import DreamJob from "../Components/LandingPage/DreamJob";
import JobCategory from "../Components/LandingPage/JobCategory";
import Testimonials from "../Components/LandingPage/Testimonials";
import Working from "../Components/LandingPage/Working";


const HomePage = () => {
    return (
        <div className="min-h-screen bg-mine-shaft-950 font-['poppins'] 
        px-3 sm:px-6 lg:px-10">
            <div className="max-w-7xl mx-auto">
            <DreamJob/>
            <Companies/>
            <JobCategory/>
            <Working/>
            <Testimonials/>
            </div>
        </div>
    
    );
};

export default HomePage;                                