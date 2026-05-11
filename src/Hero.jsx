import './index.css'

const Hero = () => {
    return (
      <div>
        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content flex-col lg:flex-row-reverse">
            <img
              src="./assets/hero.png"
              className="max-w-sm rounded-lg shadow-2xl"
            />
            <div>
              <h1 className="text-5xl font-bold">
                Build Better with <br />{" "}
                <span className="text-[#6366F1]">DevScale</span>
              </h1>
              <p className="py-6 text-xl">
                The ultimate developer experience for building, shipping, and
                scaling modern software. Streamline your workflow with
                AI-powered deployment and real-time observability.
              </p>
              <div className='flex gap-3'>
                <button className="btn btn-primary">Get Started</button>
                <button className="btn"><img src="./assets/docs.png" alt="" /> View Docs </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
};

export default Hero;