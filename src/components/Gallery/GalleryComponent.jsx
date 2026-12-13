import React from "react";
import LightGallery from "lightgallery/react";
import "./style.css";

// LightGallery styles
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import "lightgallery/css/lg-autoplay.css";

// Plugins
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import lgAutoplay from "lightgallery/plugins/autoplay";
import { images } from "../../lib/imageResources";

const GalleryComponent = () => {
  return (
    <div className="gallery-wrapper">
      <LightGallery speed={500} plugins={[lgThumbnail, lgZoom, lgAutoplay]}>
        {images.map((img) => (
          <a key={img.id} href={img.src} className="gallery-item">
            <img src={img.src} alt={img.alt} loading="lazy" />
          </a>
        ))}
      </LightGallery>
    </div>
  );
};

export default GalleryComponent;
