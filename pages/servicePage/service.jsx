import { ButtonPillOrange } from "/src/components/ui/Button";
import { Card } from "flowbite-react";
function Service() {
  return (
    <>
      {/* jombotron */}
      <section className="relative">
        <div className="relative h-70 lg:h-100 w-full bg-cover bg-center bg-no-repeat rounded-xl" style={{backgroundImage: `url(${import.meta.env.BASE_URL}serviceImage/banner_services.jpeg)`}}>
          <div className="grid gap-3 pt-10 ps-10 w-[70%] md:w-[50%]">
            <div className="flex gap-1 items-center bg-[#b9e0a4] w-fit px-3 py-1 rounded-full">
              <img src={`${import.meta.env.BASE_URL}serviceImage/leaf.png`} alt="" className="w-4 h-4" />
              <p className="text-green-800  text-xs md:text-sm">Our Services</p>
            </div>
            <div className="text-md lg:text-3xl font-bold">
              Making Your Grocery Shoping{" "}
              <span className="text-green-600">Easier and Fresher.</span>
            </div>
            <p className="text-xs md:text-md w-[70%]">
              From fresh groceries to fast delivery, we make your everyday
              shoping simple, convenient, and reliable.
            </p>
            <ButtonPillOrange children={"Explore Our Services > "} />
          </div>
        </div>

        <div className="relative bg-white">
          <div className="absolute -top-4 left-[-10%] h-30 w-[120%] rounded-t-[100%] bg-white" />
          <div className="relative z-10 px-6 text-center">
            <img
              src="/serviceImage/leaf-divider.png"
              alt=""
              className="w-35 mx-auto"
            />
            <h2 className="text-md lg:text-3xl font-bold">What We Offer</h2>
            <p className="text-xs md:text-md md:mt-2 text-gray-600">
              Discover the benefits of shopping with Fresh Cart.
            </p>
          </div>
        </div>
      </section>

      {/* Section “What We Offer”kalo  */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-5 text-xs md:text-md overflow-visible">
        <Card className="group relative bg-[#f6fff1] transition-all duration-300 hover:scale-105 hover:z-20">
          <div className="flex flex-col gap-2 items-center text-center h-full">
            <img
              src={`${import.meta.env.BASE_URL}serviceImage/delivery.png`}
              alt="Delivery Service"
              className="h-19 lg:h-25 w-19 lg:w-25 object-contain bg-[#d9f0cd] p-4 rounded-full transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(360deg)]"
            />
            <p className="font-semibold">Fast Delivery</p>
            <p className="text-md text-gray-600">
              Get Your Groceries delivered straight to your doorstep quickly and
              conveniently.
            </p>
          </div>
        </Card>
        <Card className="group relative bg-[#fcf9e4] transition-all duration-300 hover:scale-105 hover:z-20">
          <div className="flex flex-col gap-2 items-center text-center h-full">
            <img
              src={`${import.meta.env.BASE_URL}serviceImage/leaf.png`}
              alt="Leaf"
              className="h-19 lg:h-25 w-19 lg:w-25 object-contain bg-[#fff395] p-4 rounded-full transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(360deg)]"
            />
            <p className="font-semibold">Fresh Product</p>
            <p className="text-md text-gray-600">
              Enjuy carefully selected fresh fruits, vegetables, and quality
              daily essentials..
            </p>
          </div>
        </Card>
        <Card className="group relative bg-[#f6fff1] transition-all duration-300 hover:scale-105 hover:z-20">
          <div className="flex flex-col gap-2 items-center text-center h-full">
            <img
              src={`${import.meta.env.BASE_URL}serviceImage/shoping-bag.png`}
              alt="Shoping"
              className="h-19 lg:h-25 w-19 lg:w-25 object-contain bg-[#d9f0cd] p-4 rounded-full transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(360deg)]"
            />
            <p className="font-semibold">Easy Online Shopping</p>
            <p className="text-md text-gray-600">
              Browse and order your favorite groceries anytime from the comfort
              of your home.
            </p>
          </div>
        </Card>
        <Card className="group relative bg-[#fcf9e4] transition-all duration-300 hover:scale-105 hover:z-20">
          <div className="flex flex-col gap-2 items-center text-center h-full">
            <img
              src={`${import.meta.env.BASE_URL}serviceImage/cs.png`}
              alt="Customer Service"
              className="h-19 lg:h-25 w-19 lg:w-25 object-contain bg-[#fff395] p-4 rounded-full transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(360deg)]"
            />
            <p className="font-semibold">Customer Support</p>
            <p className="text-md text-gray-600">
              Our team is ready to help you with questions, orders, and shopping
              assistance.
            </p>
          </div>
        </Card>
      </div>

      {/* Section How It Works */}
      <div className="pt-5">
        <div className="relative z-10 px-6 text-center">
          <img
            src={`${import.meta.env.BASE_URL}serviceImage/leaf-divider.png`}
            alt=""
            className="w-35 mx-auto"
          />
          <h2 className="text-md lg:text-3xl font-bold">How it Works</h2>
          <p className="text-xs md:text-md mt-2 text-gray-600">
            Just 3 easy steps to get your fresh groceries!.
          </p>
        </div>
        <div className="grid grid-row-[1fr_auto_1fr_auto_1fr] md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-2 mt-5 justify-items-center">
          <div className="">
            <img src={`${import.meta.env.BASE_URL}serviceImage/choose01.png`} alt="" className="block w-[85%] mx-auto h-auto rounded-xl" />
            <div className="text-center grid gap-1">
              <p className="md:text-lg font-semibold">Choose Your Products</p>
              <p className="text-xs md:text-md text-gray-600">
                Browse our products and add your favorite groceries to your
                cart.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center rotate-90 md:rotate-0">
            <img src={`${import.meta.env.BASE_URL}serviceImage/arrow.png`} alt="" className="w-[10%] md:w-10" />
          </div>
          <div className="">
            <img src={`${import.meta.env.BASE_URL}serviceImage/order02.png`} alt="" className="block w-[85%] mx-auto h-auto rounded-xl"/>
            <div className="text-center grid gap-1">
              <p className="md:text-lg font-semibold">Place Your Order</p>
              <p className="text-xs md:text-md text-gray-600">
                Review your cart and complate your order through checkout.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center rotate-90 md:rotate-0">
            <img src={`${import.meta.env.BASE_URL}serviceImage/arrow.png`} alt="" className="w-[10%] md:w-10" />
          </div>
          <div className="">
            <img src={`${import.meta.env.BASE_URL}serviceImage/receive03.png`} alt="" className="block w-[85%] mx-auto h-auto rounded-xl" />
            <div className="text-center grid gap-1">
              <p className="md:text-lg font-semibold">Receive Your Groceries</p>
              <p className="text-xs md:text-md text-gray-600">
                Sit back and wait for your groceries to arrive your doorstep.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Banner */}
      <div className="mt-6">
        <img src={`${import.meta.env.BASE_URL}serviceImage/choose-Frescart.png`} alt="" />
      </div>

      {/* CTA Banner */}
      <div style={{backgroundImage: `url(${import.meta.env.BASE_URL}serviceImage/CTA-banner.png)`}} className="h-40 mt-1 p-7 bg-cover bg-center bg-no-repeat rounded-2xl grid ">
        <p className="font-bold md:text-lg">Ready to Shop Fresh?</p>
        <p className="text-xs md:text-md">Discover fresh groceries and enjoy a better shopping experience with Fresh Cart.</p>
        <ButtonPillOrange children={"Explore Our Services > "} />
      </div>
    </>
  );
}

export default Service;
