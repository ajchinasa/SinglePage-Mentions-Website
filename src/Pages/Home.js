import HeroImg from "../Assets/Images/heroImg.jpg";
import Vector from "../Assets/Images/Vector-13.png";
import orangeVector from "../Assets/Images/orange-vector.png";
import orangeVectorRight from "../Assets/Images/orangeVectorRight.png";
import WhoAreWe from "../Assets/Images/whoAreWe.png";
import Facebook from "../Assets/Images/Facebook.png";
import Instagram from "../Assets/Images/Instagram.png";
import LinkedIn from "../Assets/Images/LinkedIn.png";
import TikTok from "../Assets/Images/Tiktok.png";
import X from "../Assets/Images/simple-icons_x.png";
import { FaCheck } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { GiBullseye } from "react-icons/gi";
import { PiArrowsOutFill } from "react-icons/pi";
import { IoIosRocket } from "react-icons/io";
import { MdOutlineArrowOutward } from "react-icons/md";
import { FaSackDollar } from "react-icons/fa6";
import { MdLockOutline } from "react-icons/md";
import { AiOutlineStock } from "react-icons/ai";
import { HiOutlineSpeakerphone } from "react-icons/hi";
import { FaRegCopyright } from "react-icons/fa";
import whatYouBenefit from "../Assets/Images/whatYouBenefit.png";
import embark from "../Assets/Images/embark.png";
import logoComment from "../Assets/Images/logoComment.png";

function Home() {
  return (
    // HER0 SECTION
    <div>
      <div className="px-6 md:px-10 lg:px-16 mt-10 lg:mt-20 max-w-full overflow-hidden">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-center lg:justify-between text-white">
          {/* Left container (Text + Buttons) */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left lg:mr-20">
            <h1 className="font-normal text-15 md:text-md:text-10 lg:text-10 xl:text-10">
              <span className="block custom">Connecting the Dots:</span>
              <span className="block"> Influencers, Brands,</span>
              <span className="block"> Success</span>
            </h1>
            <p className="mt-4 text-9 lg:text-9 xl:text-27 font-lato text-#AAAAAA">
              {/* Paragraph for small screens*/}
              <span className="block md:hidden">
                We bridge the gap between influential voices
              </span>
              <span className="block md:hidden">
                and brand aspirations, guiding you towards
              </span>
              <span className="block md:hidden">
                impactful marketing partnerships. Join us to
              </span>
              <span className="block md:hidden">
                connect the dots and witness the
              </span>
              <span className="block md:hidden">
                transformative power of influencer-driven
              </span>
              <span className="block md:hidden">success stories.</span>
              {/* Paragraph for medium to large screens*/}
              <span className="hidden md:block">
                We bridge the gap between influential voices and brand
                aspirations, guiding you{" "}
              </span>
              <span className="hidden md:block">
                towards impactful marketing partnerships. Join us to connect the
                dots and witness
              </span>
              <span className="hidden md:block">
                {" "}
                the transformative power of influencer-driven success stories.
              </span>
            </p>

            {/* Buttons */}
            <div className="flex flex-col mt-8 space-y-3 lg:flex-row lg:space-y-0 lg:space-x-4 lg:mt-12 font-bold font-roboto justify-center lg:justify-start lg:relative">
              <button className="flex items-center space-x-2 text-sm py-3 px-6 btnFilled lg:px-10 lg:py-3.5">
                <span>GET STARTED</span>
                <FaArrowRightLong />
              </button>
              <button className="flex items-center space-x-2 text-sm py-3 px-6 btnPlain lg:px-10 lg:py-3.5">
                <span>REQUEST DEMO</span>
                <MdOutlineArrowOutward />
              </button>
            </div>

            {/* Decorative Vector (only visible on larger screens) */}
            <img
              src={Vector}
              alt="Vector"
              className="hidden lg:block absolute left-80 bottom-0 transform translate-x-60 h-14 w-14 "
            />
          </div>
          {/*  lg:translate-y-0  xl:bottom-[100px] xl:translate-y-[-400%] */}

          {/* Right container (Image) */}
          <div className="w-64 h-64 md:w-96 md:h-96 lg:w-585px lg:h-585px">
            <img
              className="w-full h-full object-cover"
              src={HeroImg}
              alt="Hero Image"
            />
          </div>
        </div>

        {/* Who are we */}
        <div className="flex flex-col items-center justify-center text-center mb-20 md:mb-0 mt-32 md:mt-40 max-w-full overflow-hidden">
          <h3 className="font-normal text-3xl md:text-4xl lg:text-5xl text-[#F25211]">
            Who Are We?
          </h3>
          {/* Paragraph*/}
          <div className="mt-6 w-full lg:w-[1440px] h-auto">
            <p className="font-lato font-normal text-9 md:text-27  max-w-2xl mx-auto  leading-relaxed">
              {/* Paragraph for small screens*/}
              <span className="block md:hidden">
                We are Your Mentions, a cutting-edge
              </span>{" "}
              <span className="block md:hidden">
                influencer marketing platform that bridges
              </span>{" "}
              <span className="block md:hidden">
                the gap between individuals like yourself,
              </span>{" "}
              <span className="block md:hidden">
                {" "}
                businesses and brands determined to create
              </span>{" "}
              <span className="block md:hidden">
                {" "}
                substantial positive change. Our mission,
              </span>{" "}
              <span className="block md:hidden">
                {" "}
                though straightforward, is exceptionally
              </span>{" "}
              <span className="block md:hidden"> impactful.</span>
              {/* Paragraph for medium to large screens*/}
              <span className="hidden md:block">
                We are Your Mentions, a cutting-edge influencer marketing
                platform that bridges the gap between
              </span>
              <span className="hidden md:block">
                individuals like yourself, businesses, and brands determined to
                create substantial positive change.
              </span>
              <span className="hidden md:block">
                Our mission, though straightforward, is exceptionally impactful.
              </span>
            </p>
          </div>
        </div>

        {/* Who are we- Section B*/}
        <div className="flex flex-col justify-center items-center lg:flex-row md:mt-20 md:space-x-12  lg:h-[531px] lg:w-[1143px] w-full px-4 overflow-hidden">
          {/* Image */}
          <img
            className="object-cover rounded-2xl md:rounded-lg h-208px w-296px md:h-531px md:w-550px"
            src={WhoAreWe}
            alt="WhoAreWe"
          />

          {/* List of items */}
          <ul className="flex flex-col items-start justify-center h-full pt-10 font-lato font-normal text-left justify-between  w-full max-w-sm md:max-w-none">
            <li className="list">
              <FaCheck className="FaCheck" />
              <p className="list-paragraph">
                We tell the right brand story through the right{" "}
                <span className="block">people to the right people.</span>
              </p>
            </li>

            <li className="list">
              <FaCheck className="FaCheck" />
              <p className="list-paragraph">
                We share authentic stories that resonate{" "}
                <span className="block">with the brand's target audience.</span>
              </p>
            </li>

            <li className="list">
              <FaCheck className="FaCheck" />
              <p className="list-paragraph">
                We create an effective channel that connects{" "}
                <span className="block">influencers with brands.</span>
              </p>
            </li>

            <li className="list">
              <FaCheck className="FaCheck" />
              <p className="list-paragraph">
                At Your Mentions, we help brands make data-driven{" "}
                <span className="block">
                  decisions and optimize future strategies.
                </span>
              </p>
            </li>

            <li className="list">
              <FaCheck className="FaCheck" />
              <p className="list-paragraph">
                We provide detailed analytics metrics to evaluate{" "}
                <span className="block">the success of brand campaigns.</span>
              </p>
            </li>
          </ul>
        </div>

        {/* Why Join Us  */}
        <div className="relative">
          <div className="absolute w-[769px] h-[769px] bg-gradient-to-r from-#002B2B47  to-#002B2B rounded-full opacity-30 top-[1709px] left-[50%] transform -translate-x-1/2 -translate-y-1/2 md:top-[350px] md:left-[50%] md:w-[720px] md:h-[720px]"></div>

          <div className=" text-center mt-14 md:mt-32 px-4 relative z-10 overflow-hidden">
            <h3 className="font-normal text-17 md:text-7 text-#F25211 ">
              Why Join Us ?
            </h3>
            <p className="text-9 font-lato font-bold mt-4 md:text-3">
              Joining our community of influencers and businesses provides you
              with endless possibilities.
            </p>
          </div>

          {/* Why Join Us BOXES */}
          <div className="container mx-auto flex flex-col lg:flex-row justify-center items-center mt-16 px-4 md:px-0 h-auto md:h-[342px] w-full gap-y-8 md:gap-x-10 font-lato overflow-hidden">
            <div className="box-container">
              <GiBullseye className="box-icon bg-#002B2B47 " />
              <strong className="block text-18 md:text-3 font-bold">
                Targeted Audiences
              </strong>
              <p className="box-paragraph">
                Your Mentions provides businesses with the platform to find
                influencers whose audiences align with their target
                demographics, ensuring more precise marketing efforts.
              </p>
              <a href="" className="box-link h-6 font-normal">
                Read More
                <FaArrowRightLong className="w-18.67px h-14.65px" />
              </a>
            </div>

            <div className="box-container">
              <PiArrowsOutFill className="box-icon bg-slate-300 text-red" />
              <strong className="text-18 md:text-3 font-bold">
                Campaign Flexibility
              </strong>
              <p className="box-paragraph">
                We offer a range of influencers with varying follower counts and
                engagement levels, allowing businesses to find partners that fit
                their budgets and campaign goals.
              </p>
              <a href="" className="box-link h-6 font-normal">
                Read More
                <FaArrowRightLong className="w-18.67px h-14.65px" />
              </a>
            </div>

            <div className="box-container">
              <IoIosRocket className="box-icon bg-#F25211" />
              <strong className="text-18 md:text-3 font-bold">
                Scalability
              </strong>
              <p className="box-paragraph">
                Businesses can easily scale their influencer marketing efforts
                by accessing a diverse pool of influencers on our platform,
                making it suitable for both small startups and large
                corporations.
              </p>
              <a href="" className="box-link h-6 font-normal">
                Read More
                <FaArrowRightLong className="w-18.67px h-14.65px" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* What you benefit */}
      <div>
        <div className="w-full bg-#001A1A  mt-8 lg:mt-52  py-10 lg:py-20 mx-0 px-4  max-w-none overflow-hidden">
          <div className="flex flex-col lg:flex-row items-stretch justify-between w-full">
            {/* Left Side (Text and Benefits List) */}

            <div className="w-full md:w-1/2 ">
              <div className="flex flex-col lg:flex-row items-center lg:items-start">
                <div className="text-center lg:text-left w-full max-w-4xl mx-auto ">
                  <h3 className="text-#F25211 text-17 md:text-7 font-normal mb-4">
                    What You Benefit
                  </h3>
                  <p className="text-9 md:text-11 opacity-70 mb-12 font-normal font-lato ">
                    <span className="block sm:inline">
                      Welcome to our Influencer platform, where
                    </span>
                    <span className="block sm:inline">
                      opportunities abound and possibilities are
                    </span>
                    <span className="block sm:inline">endless.</span>
                  </p>
                </div>

                {/* Decorative Vector (only visible on larger screens) */}
                <div className="hidden lg:block pl-4 md:pl-10">
                  <img
                    className="h-auto w-full max-w-123px"
                    src={orangeVector}
                    alt="Vector"
                  />
                </div>
              </div>

              {/* List Container */}
              <div className="list-container     ">
                <div>
                  <FaSackDollar className="list-icon bg-#F25211" />
                </div>
                <div className="flex flex-col gap-y-1">
                  <p className=" text:20 md:text-3 font-bold">
                    Monetize Your Influence
                  </p>
                  <p className="text-21 md:text-1 opacity-70 font-normal text-#FFFFFF">
                    Be rest assured that your influence and your passion
                    translates into profit.
                  </p>
                </div>
              </div>

              <div className="list-container">
                <div>
                  <MdLockOutline className="list-icon bg-sky-500" />
                </div>
                <div className="flex flex-col gap-y-5.58px -mt-1 md:-mt-0 md:gap-y-2">
                  <p className="text:20 md:text-3 font-bold">
                    Secured and Escrowed Payments
                  </p>
                  <p className="text-21 md:text-1 opacity-70 font-normal text-#FFFFFF">
                    Payments are held in Escrow, until terms of collaborations
                    are met.
                  </p>
                </div>
              </div>

              <div className="list-container ">
                <div>
                  <HiOutlineSpeakerphone className="list-icon bg-emerald-600" />
                </div>
                <div className="flex flex-col gap-y-5.58px -mt-1 md:-mt-0 md:gap-y-2">
                  <p className="text:20 md:text-3 font-bold">
                    Global Influencing
                  </p>
                  <p className="text-21 md:text-1 opacity-70 font-normal text-#FFFFFF">
                    Connect with brands that match your interest from all around
                    the globe.
                  </p>
                </div>
              </div>

              <div className="list-container ">
                <div>
                  <AiOutlineStock className="list-icon bg-yellow-400" />
                </div>
                <div className="flex flex-col gap-y-5.58px -mt-1 md:-mt-0 md:gap-y-2">
                  <p className="text:20 md:text-3 font-bold">
                    Steady Personal and Brand Growth
                  </p>
                  <p className="text-21 md:text-1 opacity-70 font-normal text-#FFFFFF">
                    We support you through your journey to achieving great
                    feats.
                  </p>
                </div>
              </div>
            </div>

            {/* Right side */}
            {/* what you benifit image*/}
            <div className="hidden lg:block md:w-[50%] mt-10 md:mt-0 w-full">
              <img
                className="w-full h-auto"
                src={whatYouBenefit}
                alt="whatYouBenefit"
              />
            </div>
          </div>
        </div>

        {/* Ready to embark  */}
        <div>
          <div className="bg-#CCE6E6 flex flex-col md:flex-row w-full max-w-full h-auto box-border overflow-hidden pb-10 md:pb-0 pr-4 md:pr-10 overflow-hidden">
            {/*Left side*/}
            <img
              className="hidden lg:block w-full md:w-1/3 h-auto object-cover"
              src={embark}
              alt="embark"
            />

            {/* Decorative Vector (only visible on larger screens) */}
            <img
              className=" hidden lg:block h-172px w-105px mt-10"
              src={orangeVectorRight}
              alt="Vector"
            />

            {/*Right side*/}
            <div className="w-full h-auto md:w-2/3 flex flex-col gap-y-10 mt-20 pl-4  font-monserat">
              <h4 className="text-22 md:text-8 font-bold whitespace-normal text-#001A1A ">
                <span>Ready to embark on your influencer</span>
                <span className="block">
                  journey with
                  <span className="text-22 md:text-12 text-#2B9595">
                    Your Mentions
                  </span>
                  ?
                </span>
              </h4>

              <p className="text-23 md:text-4 font-normal text-#555555">
                <a href="#">
                  <span className="text-23 md:text-6 text-#F25211">
                    Sign Up
                  </span>
                </a>{" "}
                today, and let us start telling the right brand story{" "}
                <span className="block">
                  through the right people to the right people. Your{" "}
                </span>
                influence matters and we are here to help you make it
                <span className="block"> count.</span>
              </p>
            </div>
          </div>
        </div>

        {/* About Us */}

        <div className="flex w-full h-auto justify-between flex-row gap-4 md:gap-264 items-center py-10 md:py-20 px-4 md:px-16 overflow-hidden">
          <div className="">
            {/* Image logo*/}
            <img
              src={logoComment}
              alt="logoComment"
              className="w-24 h-24 md:w-auto md:h-auto"
            />
          </div>
          {/* Right side */}
          <div className="flex sm:flex-row gap-x-51.37px md:gap-x-36 sm:ml-0 md:ml-auto">
            <div className="flex flex-col gap-y-8  text-center md:text-left">
              <p className=" aboutUs-list-container ">About Us</p>

              <ul className="aboutUs-ul ">
                <li className="aboutUs-li">Promotions</li>
                <li className="aboutUs-li">Offers</li>
                <li className="aboutUs-li">Category</li>
              </ul>
            </div>

            <div className="flex flex-col gap-y-8 text-center md:text-left">
              <p className=" aboutUs-list-container">Products</p>

              <ul className="aboutUs-ul">
                <li className="aboutUs-li">Catalog</li>
                <li className="aboutUs-li">Premium</li>
              </ul>
            </div>
            <div className="flex flex-col gap-y-8 text-center md:text-left">
              <p className=" aboutUs-list-container">Terms of Service</p>

              <ul className="aboutUs-ul">
                <li className=" aboutUs-li">Privacy Policy</li>
                <li className=" aboutUs-li">Terms of Contract</li>
                <li className=" aboutUs-li">Eligibility</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-8 text-#E6E6E6 ">
        <hr></hr>
      </div>
      {/* FOOTER */}
      <div
        className="flex justify-between items-center text-white mx-4 md:mx-10 py-2 md:py-4
      "
      >
        {/* LEFT SIDE */}
        <div className="flex justify-between items-center gap-x-2 md:gap-x-7 h-12.88px md:h-8 w-98px md:w-260px ">
          <a href="" alt="">
            <img
              className="rounded h:12.88px w-12.88px md:h-8 md:w-8"
              src={Facebook}
              alt="Facebook"
            />
          </a>
          <a href="" alt="">
            <img
              className="rounded h-12.88px w-12.88px md:h-8 md:w-8"
              src={Instagram}
              alt="Instagram"
            />
          </a>
          <a href="" alt="">
            <img
              className="rounded h-12.88px w-12.88px md:h-8 md:w-8"
              src={LinkedIn}
              alt="LinkedIn"
            />
          </a>
          <a href="" alt="">
            <img
              className="rounded h-12.88px w-12.88px md:h-8 md:w-8"
              src={TikTok}
              alt="TikTok"
            />
          </a>
          <a href="" alt="">
            <img className="rounded h-2 w-2 md:h-5 md:w-5" src={X} alt="X" />
          </a>
        </div>

        {/* RIGHT SIDE*/}
        <div className="flex gap-x-9.46px md:gap-x-5 h-15.14px w-122.75px md:h-8 md:w-260px text-24 md:text-2 items-center text-#FFFFFF font-normal font-lato overflow-hidden ">
          <FaRegCopyright className="h-15.14px w-15.14px md:h-8 md:w-8" />
          <p>Your mentions</p>
          <p className="text-#E6E6E6 flex h-2 w-2 relative top-[-12px] text-4xl md:relative md:top-[-17px] md:text-6xl  items-center justify-center leading-none">
            .
          </p>
          <p>2023</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
