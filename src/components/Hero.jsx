const Hero = () => {
  return (
    <main className="hero container">
      {/* This div (hero-content) should NOT be empty.
        It should contain ALL the text and buttons.
      */}
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>
          YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.
          YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.
        </p>

        {/* I've added classNames from the video to make them red/gray */}
        <div className="hero-btn">
          <button>Shop Now</button>
          <button className="secondary-btn">Category</button>
        </div>

        <div className="shopping">
          <p>Also Available On</p>
        </div>

        <div className="brand-icons">
          <img src="/images/amazon.png" alt="amazon-logo" />
          <img src="/images/flipkart.png" alt="flipkart-logo" />
        </div>
      </div>
      {/* NOW, there are only TWO children inside <main>:
        1. <div className="hero-content">
        2. <div className="hero-image">
        This is the correct two-column layout.
      */}
      <div className="hero-image">
        <img src="/images/shoe_image.png" alt="hero-logo" />
      </div>
    </main>
  );
};
export default Hero;
