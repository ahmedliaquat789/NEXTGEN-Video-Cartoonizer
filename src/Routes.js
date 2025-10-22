import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext"; // Import AuthProvider
import AppContainer from "./containers/AppContainer/AppContainer";
import Login from './authentication/Login/Login';
import Signup from './authentication/SignUp/Signup';
import Pricing from "./Pages/Pricing/Pricing";
import Blogs from "./Pages/Blogs/Blogs";
import Articles from "./Pages/Articles/Articles";
import ArticlesDetails from "./Pages/ArticlesDetails/ArticlesDetails";
import Extension from "./Pages/Extension/Extension";
import VideoGuide from "./Pages/VideoGuide/VideoGuide";
import AboutUs from "./Pages/aboutus";
import ImageUpscale from "./Pages/ImageUpscaling/ImageUpscaling";
import Image2Image from "./Pages//Image2Image/Image2Image";
import VideoUpscale from "./Pages/VideoUpscaling/VideoUpscaling";
import Text2Image from "./Pages/Text2Image/Text2Image";
import CartoonMaker from "../src/Pages/CartoonMaker";
import PaymentWrapper from "./Pages/Pricing/PaymentWrapper";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_51QR9pHI2OasEl3TAwDW0jUA7ZCD3O6BrPOT0L2Ztfsb6wSUzBB7tsv7dviRSsFUDd1wRPRHl2BSglIEeL5g4IiGe00YbRmbGBp");

const StripeWrapper = ({ children }) => (
  <Elements stripe={stripePromise}>{children}</Elements>
);

const Router = () => {
  return (
    <AuthProvider> {/* Move AuthProvider here to wrap the entire app */}
      <BrowserRouter>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="/*" element={<AppContainer />}>
            <Route index element={<CartoonMaker />} />
            <Route path="blogs" element={<Blogs />} />
            <Route path="blogs/all-articles" element={<Articles />} />
            <Route path="article/details" element={<ArticlesDetails />} />
            <Route path="extension" element={<Extension />} />
            <Route path="guide" element={<VideoGuide />} />
            <Route path="aboutus" element={<AboutUs />} />
            <Route path="imageupscale" element={<ImageUpscale />} />
            <Route path="videoupscale" element={<VideoUpscale />} />
            <Route path="text2image" element={<Text2Image />} />
            <Route path="image2image" element={<Image2Image />} />

            {/* Wrap specific routes with Stripe Elements */}
            <Route
              path="pricing"
              element={
                <StripeWrapper>
                  <Pricing />
                </StripeWrapper>
              }
            />
            <Route
              path="paymentwrapper"
              element={
                <StripeWrapper>
                  <PaymentWrapper />
                </StripeWrapper>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default Router;
