import "../index.css";

const Footer = () => {
  return (
    <div>
      <footer>
        <div className="footer sm:footer-horizontal bg-base-200 text-base-content p-10">
          <aside>
            <h1 className="font-bold">DevScale</h1>
            <p>
              Empowering developers to build the next generation of digital
              products with speed and precision. Born in the cloud, built for
              scale.
            </p>
            <div>
              <li className="flex gap-2 py-5">
                <ul>
                  <img src="./assets/globe.png" alt="" />
                </ul>
                <ul>
                  <img src="./assets/mail.png" alt="" />
                </ul>
                <ul>
                  <img src="./assets/3p.png" alt="" />
                </ul>
              </li>
            </div>
          </aside>
          <nav>
            <h6 className="footer-title">Product</h6>
            <a className="link link-hover">Documentation</a>
            <a className="link link-hover">Changelog</a>
            <a className="link link-hover">Status</a>
          </nav>
          <nav>
            <h6 className="footer-title">Company</h6>
            <a className="link link-hover">About us</a>
            <a className="link link-hover">Contact</a>
            <a className="link link-hover">Careers</a>
          </nav>
          <nav>
            <h6 className="footer-title">Legal</h6>
            <a className="link link-hover">Terms of use</a>
            <a className="link link-hover">Privacy policy</a>
            <a className="link link-hover">Cookie policy</a>
          </nav>
        </div>
        <div className="text-center py-6 bg-base-200">
          <p>© 2024 DevScale Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
