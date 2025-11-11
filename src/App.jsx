import { useState, useEffect } from 'react';
import './App.scss'
import "./assets/icons/style.css";
import logo from "./assets/images/logo.png";
import checkImage from "./assets/images/check.png";
import hero from "./assets/images/hero.png";
import connect from "./assets/images/connect.png";
import sort from "./assets/images/sort.png";
import delivered from "./assets/images/delivered.png";
import fulfilment from "./assets/images/fulfilment.png";
import tracking from "./assets/images/tracking.png";
import map from "./assets/images/map.png";
import getStarted from "./assets/images/get-started.png";
import chart from "./assets/images/chart.png";
import textA from "./assets/images/text.png";
import Navigation from './components/Navigation';

function App() {

  const [openedHiddenNav, setOpenedHiddenNav] = useState(false);

  const [drpId, setDrpId] = useState(null);

  const [sumDrpIsOpen, setSumDrpIsOpen] = useState(false);

  const deliveryStep = [
    {
      id: 1,
      image: connect,
      title: "Connect & send inventory",
      text: "Install our app and connect your store. Import your products and send your inventory to any of our facilities or your most popular delivered city."
    },
    {
      id: 2,
      image: sort,
      title: "We sort and store",
      text: "Our team will sort and store your inventory at our micro-fulfilment centers positioned conveniently near your customers."
    },
    {
      id: 3,
      image: delivered,
      title: "Shipped & delivered within hours",
      text: "Once an order is placed, we pack and send your order out using local courier partners. All tracked conveniently through your custom tracking page."
    },
  ];

  const faqList = [
    {
      id: 1,
      title: "How fast is same-day delivery?",
      answear: "Localli is growing every month to offer delivery to your customers in as little as 2-hours. As we expand, so do you."
    },
    {
      id: 2,
      title: "Is it expensive to offer same-day delivery?",
      answear: "Localli is growing every month to offer delivery to your customers in as little as 2-hours. As we expand, so do you."
    },
    {
      id: 3,
      title: "Where are these fulfilment centers located?",
      answear: "Localli is growing every month to offer delivery to your customers in as little as 2-hours. As we expand, so do you."
    },
    {
      id: 4,
      title: "How will customers be able to choose this delivery option?",
      answear: "Localli is growing every month to offer delivery to your customers in as little as 2-hours. As we expand, so do you."
    },
    {
      id: 5,
      title: "How can I get Localli?",
      answear: "Localli is growing every month to offer delivery to your customers in as little as 2-hours. As we expand, so do you."
    }
  ];


  const [selectedOption, setSelectedOption] = useState(3);

  const options = [
    { id: 1, title: "Option 1", price: "Free", translateY: "-68%" },
    { id: 2, title: "Option 2", price: "$8.90", translateY: "-23%" },
    {
      id: 3,
      title: "Same-Day Delivery with Localli",
      subtitle: "Delivered within a couple of hours",
      price: "$12.00",
      translateY: "30%",
      double: true
    }
  ];

  const currentTop = selectedOption
    ? options.find((opt) => opt.id === selectedOption).transform
    : "0%";

  function toggleDrp(id) {
    setDrpId(drpId === id ? null : id);
  }

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className='site'>
      <header className='header'>
        <div className='container'>
          <div className='header-inner'>
            <a href="/" className='header-logo-holder'>
              <img src={logo} alt="header logo" className='header-logo-image' width="112" height="39" fetchPriority="high"
                decoding="async" />
            </a>
            <Navigation devicetypeNav="web" />

            <button type='button' className='btn header-request-btn'>
              {isMobile ? "Beta" : "Request Beta"}
            </button>
            <button type='button' className='header-burger-btn' aria-label="open hidden navigation menu" onClick={() => setOpenedHiddenNav(true)}>
              <i className="icon-menu header-burger-icon"></i>
            </button>
            <div className={`header-hidden-navigation ${openedHiddenNav === true ? "open" : ""}`}>
              <button type='button' className='hidden-nav-close-btn' aria-label="close hidden navigation menu" onClick={() => setOpenedHiddenNav(false)}>
                <i className="icon-cross hidden-nav-close-icon"></i>
              </button>
              <Navigation devicetypeNav="mobile" />
            </div>
          </div>
        </div>
      </header>
      <main className='main'>
        <section className='same-day'>
          <div className='container'>
            <div className='same-day-inner'>
              <h1 className='title same-day-title'>Introducing Localli</h1>
              <p className='subtitle same-day-subtitle'>Same-day Delivery for Shopify Brands.</p>
              <p className='description same-day-description'>Localli is a fulfilment & delivery service that allows you to offer a same-day delivery experience for your customers conveniently from their checkout page.</p>
              <div className='same-day-links'>
                <button type='button' className='btn header-request-btn'>
                  Request Beta
                </button>
                <a href="#" className="how-it-warks-link">How it works</a>
              </div>
              <div className='offer-list'>
                <div className='offer-list-item'>
                  <img src={checkImage} alt="check image" className='offer-list-item-image' width="18" height="13" />
                  <span className='offer-list-item-text'>Increase your store conversions</span>
                </div>
                <div className='offer-list-item'>
                  <img src={checkImage} alt="check image" className='offer-list-item-image' />
                  <span className='offer-list-item-text'>Offer an Amazon like delivery experience</span>
                </div>
                <div className='offer-list-item'>
                  <img src={checkImage} alt="check image" className='offer-list-item-image' />
                  <span className='offer-list-item-text'>Reduce your abandoned carts</span>
                </div>
              </div>
              <img src={hero} alt="hero image" className='same-day-image' fetchpriority="high"
                decoding="async" />
            </div>
          </div>
        </section>
        <section className='localli-operates'>
          <div className='container'>
            <div className='localli-operates-inner'>
              <h1 className='title same-day-title'>Introducing Localli</h1>
              <p className='subtitle localli-operates-subtitle'>Localli operates a network of micro-fulfilment spaces across the country in major cities, down to your nearest neighborhood.</p>
              <img src={fulfilment} alt="localli-operates image" className='localli-operates-image' width="817" height="385" />
            </div>
          </div>
        </section>
        <section className='delivery-steps'>
          <div className='container'>
            <div className='delivery-steps-inner'>
              <h2 className='title same-day-title'>How it works</h2>
              <p className='subtitle delivery-steps-subtitle'>Same-day delivery in 3-simple steps.</p>
              <ul className='delivery-steps-list'>
                {
                  deliveryStep.map(item => (
                    <li className='delivery-steps-item' key={item.id}>
                      <img src={item.image} alt="delivery step image" className='delivery-step-image' width="354px" height="210" />
                      <h3 className='delivery-step-title'>{`${item.id}. ${item.title}`}</h3>
                      <p className='delivery-step-text'>{item.text}</p>
                    </li>
                  ))
                }
              </ul>
            </div>
          </div>
        </section>
        <section className='custom-branded'>
          <div className='container'>
            <div className='custom-branded-inner'>
              <div className='custom-branded-content'>
                <h2 className='subtitle custom-branded-subtitle'>Custom Branded Tracking Page.</h2>
                <p className='description custom-branded-description'>Customize your tracking page and create unique upsell experiences within one page to increase your retention rate. You can also track your sales generated from the tracking page in our beautiful dashboard.</p>
                <button type='button' className='btn'>
                  Request Beta
                </button>
              </div>
              <div className='custom-branded-image-holder'>
                <img src={tracking} alt="customize your tracking page" className='custom-branded-image' width="605" height="342" />
              </div>
            </div>
          </div>
        </section>
        <section className='affordable-delivery'>
          <div className='container'>
            <div className='affordable-delivery-inner'>
              <div className='affordable-delivery-payment-info'>
                <div className='show-order-summary-drp'>
                  <div className={`show-order-summary-header ${sumDrpIsOpen ? "open" : ""}`} onClick={() => setSumDrpIsOpen(!sumDrpIsOpen)}>
                    <div className='show-order-summary-openings'>
                      <img src={chart} alt="chart image" className='show-order-summary-chart' />
                      <p className='show-order-summary-title'>Show order summary</p>
                      <i className="icon-Vector show-order-summary-icon"></i>
                    </div>
                    <p className='show-order-summary-price'>$54.57</p>
                  </div>
                  <div className='show-order-summary-body'>
                    <div className='show-order-sumdrp-inner'>
                      <div className='show-order-summary-content'>
                        $123
                      </div>
                    </div>
                  </div>
                </div>
                <div className='info-shipping-payment-contacts'>
                  <div className='info-shipping-payment'>
                    <div className='info-shipping-payment-level pass'>
                      <p className='info-shipping-payment-title'>Information</p>
                    </div>
                    <div className='info-shipping-payment-level now'>
                      <i className="icon-Vector1 info-shipping-payment-arrow"></i>
                      <p className='info-shipping-payment-title'>Shipping</p>
                    </div>
                    <div className='info-shipping-payment-level'>
                      <i className="icon-Vector1 info-shipping-payment-arrow"></i>
                      <p className='info-shipping-payment-title'>Payment</p>
                    </div>
                  </div>
                  <div className='contact-and-ship-to'>
                    <div className='ship-contact-item'>
                      <div className='ship-contact-info-change'>
                        <p className='ship-title'>Contact</p>
                        <button type='button' className='ship-change'>Change</button>
                      </div>
                      <a href="mailto:jon@mail.com" className='ship-contact-ship-link'>jon@mail.com</a>
                    </div>
                    <div className='ship-contact-item'>
                      <div className='ship-contact-info-change'>
                        <p className='ship-title'>Ship to</p>
                        <button type='button' className='ship-change'>Change</button>
                      </div>
                      <a href="http://www.StreetLoremIpsum.com/maps/search" className='ship-contact-ship-link'>152 ne 10th st,Miami FL 33030,United States</a>
                    </div>
                  </div>
                </div>
                <div className='shipping-method'>
                  <p className='shipping-method-title'>Shipping menthod</p>
                  <div className='shipping-method-selection'>

                    <div className="delivery-options" style={{ position: "relative" }}>
                      {options.map((opt) => (
                        <label
                          key={opt.id}
                          className={`option ${selectedOption === opt.id ? "active" : ""}`}
                        >
                          <input
                            type="radio"
                            name="delivery"
                            value={opt.id}
                            onChange={() => setSelectedOption(opt.id)}
                            checked={selectedOption === opt.id}
                          />
                          <span className="custom-radio"></span>
                          <div className="option-text">
                            {opt.double ? (
                              <div className="option-double-block">
                                <div className="option-title">{opt.title}</div>
                                <div className="option-subtitle">{opt.subtitle}</div>
                              </div>
                            ) : (
                              <div className="option-title">{opt.title}</div>
                            )}
                            <div className="option-price">{opt.price}</div>
                          </div>
                        </label>
                      ))}

                      {selectedOption && (
                        <div
                          className="hint-text"
                          style={{
                            transform: `translateY(${options.find(opt => opt.id === selectedOption).translateY})`
                          }}
                        >
                          <img src={textA} alt="text hint" className="option-text-img" />
                        </div>
                      )}
                    </div>



                  </div>
                  <button type='button' className='shipping-method-payment-btn btn secondary-btn'>
                    Continue to payment
                  </button>
                </div>
              </div>
              <div className='affordable-delivery-content'>
                <h2 className='subtitle affordable-delivery-subtitle'>Affordable delivery without the wait.</h2>
                <p className='description affordable-delivery-description'>For the same price as most standard shipping options, it’s time to upgrade your customer purchasing experience and increase your conversion rates, today!</p>
              </div>
            </div>
          </div>
        </section>
        <section className='expanding-to'>
          <div className='container'>
            <div className='expanding-to-inner'>
              <h2 className='subtitle expanding-to-subtitle'>Expanding to a city near you.</h2>
              <p className='description expanding-to-description'>Localli is growing every month to offer delivery to your customers in as little as 2-hours. As we expand, so do you.</p>
              <p className='description expanding-to-description'>Currently operating: <span className='expanding-to-description-text'>Los Angeles and Miami</span></p>
              <img src={map} alt="map image" className='expanding-to-map-image' width="1028" height="636" />
            </div>
          </div>
        </section>
        <section className='faq'>
          <div className='container'>
            <div className='faq-inner'>
              <h2 className='title faq-title'>FAQ’s</h2>
              <p className='subtitle faq-subtitle'>Frequently asked questions.</p>
              <ul className='faq-list'>
                {
                  faqList.map(item => (
                    <li className="faq-list-item" key={item.id} onClick={() => toggleDrp(item.id)}>
                      <div className={`faq-drp-header  ${drpId === item.id ? "open" : ""}`}>
                        <p className='faq-drp-header-title'>{item.title}</p>
                        <i className="icon-Vector faq-drp-header-icon"></i>
                      </div>
                      <div className='faq-drp-body'>
                        <div className='faq-drp-body-inner'>
                          <div className='faq-drp-inner-content'>
                            {item.answear}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))
                }
              </ul>
            </div>
          </div>
        </section>
        <section className='get-started'>
          <div className='container'>
            <div className='get-started-inner'>
              <div className='get-started-content'>
                <h1 className='title get-started-title'>Request a beta</h1>
                <p className='subtitle get-started-subtitle'>Frequently asked questions.</p>
                <p className='description get-started-description'>Customize your tracking page and create unique upsell experiences within one page to increase your retention rate. You can also track your sales generated from the tracking page in our beautiful dashboard.</p>
                <button type='button' className='btn get-started-btn'>
                  Request Beta
                </button>
              </div>
              <div className='get-started-image-holder'>
                <img src={getStarted} alt="get started image" className='get-started-image' width="549" height="326" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className='footer'>
        <div className='container'>
          <div className='footer-inner'>
            <h2 className="visually-hidden">Footer</h2>
            <div className='footer-info'>
              <a href="/" className='footer-logo-holder'>
                <img src={logo} alt="footer logo" className='footer-logo-image' width="130" height="45" fetchPriority="high"
                  decoding="async" />
              </a>
              <p className='slogan'>Same-day fullfilment & delivery for Shopify brands.</p>
              <p className='copyright-text'>&copy; 2021 Localli LLC</p>
            </div>
            <nav className='footer-navigation'>
              <ul className='footer-nav-list'>
                <li className='footer-nav-list-item'>
                  <h3 className='footer-list-item-title'>Links</h3>
                  <ul className='footer-list-list'>
                    <li className='footer-list-list-item'>
                      <a href="#" className='footer-list-list-link'>How it works</a>
                    </li>
                    <li className='footer-list-list-item'>
                      <a href="#" className='footer-list-list-link'>Pricing</a>
                    </li>
                    <li className='footer-list-list-item'>
                      <a href="#" className='footer-list-list-link'>Sign up</a>
                    </li>
                  </ul>
                </li>
                <li className='footer-nav-list-item'>
                  <h3 className='footer-list-item-title'>Resources</h3>
                  <ul className='footer-list-list'>
                    <li className='footer-list-list-item'>
                      <a href="#" className='footer-list-list-link'>FAQ’s</a>
                    </li>
                    <li className='footer-list-list-item'>
                      <a href="#" className='footer-list-list-link'>Help Center</a>
                    </li>
                    <li className='footer-list-list-item'>
                      <a href="#" className='footer-list-list-link'>Blog</a>
                    </li>
                  </ul>
                </li>
                <li className='footer-nav-list-item'>
                  <h3 className='footer-list-item-title'>Company</h3>
                  <ul className='footer-list-list'>
                    <li className='footer-list-list-item'>
                      <a href="#" className='footer-list-list-link'>About us</a>
                    </li>
                    <li className='footer-list-list-item'>
                      <a href="#" className='footer-list-list-link'>Privacy policy</a>
                    </li>
                    <li className='footer-list-list-item'>
                      <a href="#" className='footer-list-list-link'>Terms of use</a>
                    </li>
                    <li className='footer-list-list-item'>
                      <a href="#" className='footer-list-list-link'>Get in touch</a>
                    </li>
                  </ul>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App
