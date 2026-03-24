import React from 'react';
import { ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';

const FeaturedProducts = ({ featuredProducts, category, key }) => {
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    const scrollAmount = current.clientWidth; // scroll by container width
    current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
  };
  console.log("abcd5",category)

  return (
    <div key={key} id={category} className="py-2">
      <div className="container">
        <h2 className="text-center display-4 text-success mb-4 text-capitalize">{category}</h2>
        <div className="position-relative">
          <div 
            className="d-flex overflow-auto pb-2"
            style={{ scrollSnapType: 'x mandatory' }}
            ref={scrollRef}
          >
            {featuredProducts?.map((product) => (
              <div 
                key={product._id} 
                className="flex-shrink-0 px-2"
                style={{ width: '80%', maxWidth: '300px', scrollSnapAlign: 'start' }}
              >
                <div className="card h-100 border-success">
                  {/* Start: Inner Carousel */}
                  <div id={`carousel-${product._id}`} className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                      {product.images.map((img, idx) => (
                        <div key={idx} className={`carousel-item ${idx === 0 ? 'active' : ''}`}>
                          <img src={img.url} className="d-block w-100" alt={product.name} />
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* End: Inner Carousel */}
                  <div className="card-body">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text text-success">${product.price}</p>
                    <button className="btn btn-success w-100 d-flex align-items-center justify-content-center">
                      <ShoppingCart className="me-2" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => scroll('left')}
            className="btn btn-success position-absolute top-50 start-0 translate-middle-y"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={() => scroll('right')}
            className="btn btn-success position-absolute top-50 end-0 translate-middle-y"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;
