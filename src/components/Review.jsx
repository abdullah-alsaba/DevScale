import "../index.css";

const Review = () => {
  return (
    <div className="bg-[#f0f4ff] py-30">
      <div className="text-center space-y-2 mb-12">
        <h1 className="font-bold text-4xl">Trusted by the best teams</h1>
        <p>Hear from the developers who build the future with DevScale.</p>
      </div>
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mx-auto px-4 max-w-7xl">
        <div className="bg-white rounded-2xl p-8 w-full lg:w-auto">
          <div className="space-y-6">
            <p>
              "DevScale completely transformed how our team handles deployments.
              We went from weekly releases to multiple times a day with zero
              friction."
            </p>
            <div className="flex gap-3">
              <div>
                <img
                  className="w-10 h-10 rounded-full"
                  src="./assets/instructor1.png"
                  alt=""
                />
              </div>
              <div>
                <h2 className="font-bold">Alex Rivera</h2>
                <p>CTO at TechFlow</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-8 w-full lg:w-auto">
          <div className="space-y-6">
            <p>
              "The observability tools are second to none. We can track down
              bugs in production in minutes rather than hours. It's a game
              changer."
            </p>
            <div className="flex gap-3">
              <div>
                <img
                  className="w-10 h-10 rounded-full"
                  src="./assets/instructor3.png"
                  alt=""
                />
              </div>
              <div>
                <h2 className="font-bold">Sarah Jenkins</h2>
                <p>Lead Developer at CloudScale</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-8 w-full lg:w-auto">
          <div className="space-y-6">
            <p>
              "DevScale offers the perfect balance of abstraction and control. I
              can use the CLI for everything or jump into the UI for a bird's
              eye view."
            </p>
            <div className="flex gap-3">
              <div>
                <img
                  className="w-10 h-10 rounded-full"
                  src="./assets/instructor4.png"
                  alt=""
                />
              </div>
              <div>
                <h2 className="font-bold">Marcus Chen</h2>
                <p>Full-stack Engineer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;
