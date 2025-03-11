import Navbar from "../components/Navbar"; 
import Footer from "../components/Footer"; 
import AnalyticsImage from "../assets/images/analytics.webp";
import InteractiveMap from "../assets/images/interactive-map.jpg";
import BudgetImage from "../assets/images/budget-plan.jpg";

const AboutUs = () => {
  return (
    <div className="bg-blue-100 min-h-screen pt-20">

      {/* ✅ Include Navbar at the Top */}
      <Navbar /> 

      <div className="px-6 sm:px-12 lg:px-24 py-12">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900">About WanderLust</h1>
          <p className="text-gray-600 mt-3 text-lg">
            Your ultimate travel companion—explore, capture, and relive your adventures effortlessly.
          </p>
        </div>

        {/* Features Section */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {/* Feature Cards */}
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
            <img src={InteractiveMap} alt="Interactive Maps" className="mx-auto w-20 h-20" />
            <h3 className="font-semibold text-lg mt-4">Interactive Maps</h3>
            <p className="text-gray-500 text-sm mt-2">
              Discover new places and track your journeys on an interactive map.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
            <img src={BudgetImage} alt="Budget Tracker" className="mx-auto w-20 h-20" />
            <h3 className="font-semibold text-lg mt-4">Budget Tracker</h3>
            <p className="text-gray-500 text-sm mt-2">
              Track your budget and expenses and travel stress-free.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
            <img src={AnalyticsImage} alt="Travel Analytics" className="mx-auto w-20 h-20" />
            <h3 className="font-semibold text-lg mt-4">Travel Analytics</h3>
            <p className="text-gray-500 text-sm mt-2">
              Gain insights into your travel patterns with detailed analytics.
            </p>
          </div>
        </div>

        {/* Contributors Section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-semibold text-gray-900">Meet the Contributors</h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            WanderLust is a project developed by WE Cohort 5 students , committed to creating a seamless travel experience.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {/* Contributor 1 */}
            <div className="bg-white shadow-lg rounded-2xl p-6">
              <h3 className="font-semibold text-lg">Shreshtha Aggarwal</h3>
              <p className="text-gray-500 text-sm">B.Tech CS, IIIT Lucknow</p>
              <p className="text-gray-600 mt-2">
                Passionate about AI and full-stack development, contributing to user-friendly and innovative tech solutions.
              </p>
            </div>

            {/* Contributor 2 */}
            <div className="bg-white shadow-lg rounded-2xl p-6">
              <h3 className="font-semibold text-lg">Priti Kumari</h3>
              <p className="text-gray-500 text-sm">B.Tech CS, College</p>
              <p className="text-gray-600 mt-2">
                Enthusiastic about web development and data analytics, focused on enhancing user experience.
              </p>
            </div>

            {/* Contributor 3 */}
            <div className="bg-white shadow-lg rounded-2xl p-6">
              <h3 className="font-semibold text-lg">Gargi Pandey</h3>
              <p className="text-gray-500 text-sm">B.Tech CS-AI, Banasthali Vidyapith</p>
              <p className="text-gray-600 mt-2">
                Interested in AI, Web development and building scalable solutions for real-world problems.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Footer Section */}
      <Footer />  
    </div>
  );
};

export default AboutUs;
