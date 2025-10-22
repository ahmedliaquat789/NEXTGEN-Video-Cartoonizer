import React, { useEffect } from "react";
import blogsImg from "../../assets/images/img/BlogsPageImg.png";
import { Link } from "react-router-dom";
const Articles = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // This makes the scroll smooth
    });
  }, []);
  return (
    <div className="bg-color-blogs pb-5">
      <div className="PagePadding container ">
        <div className="">
          <h1 className="mainHeading mt-3">All Articles</h1>
        </div>
        <div className="row gutter-2 mt-4">
          {[1, 2, 3, 4, 5].map((row, index) => (
            <div className="col-4 pt-4" key={index} >
              <Link to="/article/details">
                <div className="card-blog-small">
                  <div className="p-0">
                    <img className="w-100" src={blogsImg} alt="" srcset="" />
                  </div>
                  <div className="p-4">
                    <p className="fs-6 ">Company News</p>
                    <h6>The Journey to Ramen Profitability</h6>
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

export default Articles;
