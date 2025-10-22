import React, { useEffect } from "react";
import "./Blogs.scss";
import blogsImg from "../../assets/images/img/blog.jpg";
import { Link } from "react-router-dom";
const Blogs = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // This makes the scroll smooth
    });
  }, []);
  return (
    <div className="bg-color-blogs pb-5">
      <div className="PagePadding container ">
        <div className="mb-4">
          <h1 className="mainHeading mt-3">NextGEN Blog</h1>
          <p className="fs-5 mt-3">
            Tips, tricks and tutorials to help you grow your audience online
          </p>
        </div>
        <Link to="/article/details">
          <div className="row card-blog ">
            <div className="col-7 p-0">
              <img className="w-100" src={blogsImg} alt="" srcset="" />
            </div>
            <div className="col-5 d-flex align-items-center">
              <div className="p-5">
                <h2>80+ Hashtags for Instagram Reels You Must Try in 2024</h2>
                <p className="fs-6 mt-3">
                  Not sure which hashtags to use on your IG reels? Check out
                  these 80+ hashtags for Instagram Reels that will boost the
                  reach of your content.
                </p>
                <p className="fs-6 fw-bold mt-3  ">Read more&nbsp;{">"}</p>
              </div>
            </div>
          </div>
        </Link>
        <div className="row gutter-2 mt-5">
          {[1, 2, 3, 4, 5].map((row, index) => (
            <div className="col-4 pt-4" key={index}>
              <Link to="/article/details">
                <div className="card-blog-small">
                  <div className="p-0">
                    <img className="w-100" src={blogsImg} alt="" srcset="" />
                  </div>
                  <div className="p-4">
                    <p className="fs-6 ">Trending Hashtag</p>
                    <h6>Trendy hashtags you must know</h6>
                    <p className="fs-6 fw-bold mt-3  ">Read more&nbsp;{">"}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Blogs;
