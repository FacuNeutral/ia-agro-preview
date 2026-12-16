import React from "react";

export const NormalVideo = ({ url = "", isImage = false }) => {
  return (
    <div
      style={{
        width: "100%",
        height: "90%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: "1.5rem",
        backgroundColor: "var(--white-color)",
      }}
    >
      {isImage ? (
        <img
          src="https://res.cloudinary.com/dkojgz9s6/image/upload/v1712173451/Images/HeatMap.jpg"
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      ) : (
        <video
          style={{
            objectFit: "cover",
            width: "100%",
            height: "100%",
          }}
          src={url}
          autoPlay
          muted
          loop
        />
      )}
    </div>
  );
};
