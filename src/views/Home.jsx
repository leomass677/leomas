import Hero from "../Component/Hero";
import WorkDetailCard from "../Component/WorkDetailCard";
import GoalAndOutcome from "../Component/goalAndOutcome";

const Home = () => {
  return (
    <div>
      <Hero />
      <div className="flex flex-col gap-12 sm:gap-16 md:gap-20 mb-24">
        {" "}
        <WorkDetailCard />
        <GoalAndOutcome />
      </div>
    </div>
  );
};

export default Home;
