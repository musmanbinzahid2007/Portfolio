import React from "react";

export default function ProfilePhoto() {
  return (
    <section
      aria-label="About Muhammad Usman Bin Zahid"
      style={{
        maxWidth: "900px",
        margin: "3rem auto",
        padding: "0 1.5rem",
        textAlign: "center",
      }}
    >
      <figure style={{ margin: 0 }}>
        <img
          src="/images/muhammad-usman-bin-zahid.jpg"
          alt="Muhammad Usman Bin Zahid — Full-Stack Developer in Pakistan"
          width="360"
          height="360"
          loading="lazy"
          style={{
            width: "100%",
            maxWidth: "360px",
            height: "auto",
            aspectRatio: "1 / 1",
            objectFit: "cover",
            objectPosition: "top center",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.12)",
          }}
        />
        <figcaption
          style={{
            marginTop: "1rem",
            fontSize: "1rem",
            lineHeight: "1.6",
          }}
        >
          <strong>Muhammad Usman Bin Zahid</strong> — Full-Stack Developer
          building custom websites and web applications with React, Node.js,
          Python, and PostgreSQL for clients in Karachi, Islamabad, Rawalpindi,
          and across Pakistan.
        </figcaption>
      </figure>
    </section>
  );
}
