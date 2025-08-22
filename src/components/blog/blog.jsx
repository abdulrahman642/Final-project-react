import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";
import "swiper/css/pagination";
import "../blog/blog.css"; 
import { Pagination, Autoplay } from 'swiper/modules';
import image from "../image/blog.webp";
import { Buttonblog } from '../buttons/button';

export default function Blog() {
    const [swiperRef, setSwiperRef] = useState(null);

  return (
    <>
      <div className="container blogcontainer">
        <div className="text-center">
          <p style={{ marginBottom: "-6px", color: "#9561fb" }}>News & Article</p>
          <h2 style={{ fontSize: "40px" }}>Read our latest insights</h2>
        </div>

        <Swiper
          onSwiper={setSwiperRef}
          spaceBetween={30}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            320: { slidesPerView: 1 }, // للموبايل
            768: { slidesPerView: 2 }, // للتابلت
            1024: { slidesPerView: 3 }, // للديسكتوب
          }}
          modules={[Pagination, Autoplay]}
          className="mySwiper"
        >
          {[1, 2, 3, 4, 5, 6].map((item, index) => (
            <SwiperSlide key={index}>
              <div className="card mt-5 w-75 m-auto shadow-sm" style={{ borderRadius: "15px" }}>
                <img src={image} className="card-img-top mt-1 m-auto" alt="..." style={{ width: "90%", borderRadius: "10px" }} />
                <div className="card-body text-center">
                  <h5 className="card-title">Card title {item}</h5>
                  <p className="card-text">
                    Some quick example text to build on the card title and make up the bulk of the card’s content.
                  </p>
                  <Buttonblog />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
