import React from 'react';

const positions = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
const SlideItem = ({ image, text, iconRef, imageRef, textRef,icons }) => {
  return (
    <div className="slide-content">
      {text && <h1 ref={textRef} className="pizza-text">{text}</h1>}
      <div className='pizza-image'>
        <img ref={imageRef} src={image} alt="slide" style={{width: "100%", borderRadius: "50%"}} />
      </div>
      {icons && icons?.length && icons.map((icon, index) => (
        <div key={index} ref={el => (iconRef.current[index] = el)} className={`icon icon-${positions[index % 4]}`}>
          <img src={icon} alt={icon} style={{width: "100%", borderRadius: "50%"}}/>
        </div>
      ))}
    </div>
  );
};

export default SlideItem;
