import "../index.css";
import { FaRegCheckCircle } from "react-icons/fa";
import { RxCrossCircled } from "react-icons/rx";

const Pricing = () => {
  return (
    <div className="bg-[#f7f8ff] py-30">
      <div className="text-center mb-20">
        <h1 className="text-3xl font-bold">Simple, Transparent Pricing</h1>
        <br />
        <p>
          Choose the plan that fits your current needs and scale when you're
          ready.
        </p>
      </div>
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
        <div className="card w-full max-w-sm bg-base-100 shadow-sm">
          <div className="card-body">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold">Basic</h2>
              <p className="text-xl">
                <span className="font-bold">$0</span>/mo
              </p>
              <p>For individuals and side projects.</p>
            </div>
            <ul className="mt-6 flex flex-col gap-2 text-xs space-y-3">
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>3 Projects</p>
              </li>
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>Community Support</p>
              </li>
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>Basic Observability</p>
              </li>
              <li className="flex gap-2 opacity-50">
                <RxCrossCircled className="text-[#4648d4]" />
                <p>Custom Domains</p>
              </li>
            </ul>
            <div className="mt-6">
              <button className="btn btn-block opacity-50">Get Started</button>
            </div>
          </div>
        </div>
        <div className="relative scale-105 -translate-y-2 shadow-2xl card w-full max-w-sm bg-base-100 border-2 border-[#4648d4] ">
          <div className="text-center mt-2">
            <h2 className="absolute -top-4 left-1/2 -translate-x-1/2 inline-block bg-[#4648d4] px-6 py-1 rounded-full font-bold text-white">
              Most Popular
            </h2>
          </div>
          <div className="card-body">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold">Pro</h2>
              <p className="text-xl">
                <span className="font-bold text-[#4648d4] text-[30px]">
                  $29
                </span>
                /mo
              </p>
              <p>For growing teams and professional dev.</p>
            </div>
            <ul className="mt-6 flex flex-col gap-2 text-xs space-y-3">
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>Unlimited Projects</p>
              </li>
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>Priority Email Support</p>
              </li>
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>Advanced Observability</p>
              </li>
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>Custom Domains</p>
              </li>
            </ul>
            <div className="mt-6">
              <button className="btn btn-primary w-full">Try Pro Now</button>
            </div>
          </div>
        </div>
        <div className="card w-full max-w-sm bg-base-100 shadow-sm">
          <div className="card-body">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold">Enterprise</h2>
              <p className="text-xl font-bold">Custom</p>
              <p>For large-scale organizations.</p>
            </div>
            <ul className="mt-6 flex flex-col gap-2 text-xs space-y-3">
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>Dedicated Account Manager</p>
              </li>
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>24/7 Phone Support</p>
              </li>
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>Custom SLA Agreements</p>
              </li>
              <li className="flex gap-2">
                <FaRegCheckCircle className="text-[#4648d4]" />
                <p>Private Cloud Deployment</p>
              </li>
            </ul>
            <div className="mt-6">
              <button className="btn btn-block opacity-50">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
