import React from "react";

const NewsItem = ({ title, description, image, url }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px" }}>
      <img
        src={image || "https://dummyimage.com/300x180/000/fff&text=News"}
        alt="News"
        style={{ width: "100%", height: "180px", objectFit: "cover" }}
      />
      <h4>{title}</h4>
      <p>{description || "No description for this news"}</p>

      <a href={url} target="_blank" rel="noreferrer">
        Read More
      </a>
    </div>
  );
};

export default NewsItem; 