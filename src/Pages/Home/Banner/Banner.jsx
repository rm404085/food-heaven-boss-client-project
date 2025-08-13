import AwesomeSlider from 'react-awesome-slider';
import withAutoplay from 'react-awesome-slider/dist/autoplay';
import 'react-awesome-slider/dist/styles.css';
import 'react-awesome-slider/dist/custom-animations/fold-out-animation.css';
import banner1 from '../../../assets/restaurant/lavo-singapore-rooftop-11.jpg'
import banner2 from '../../../assets/restaurant/OIP (1).jpeg'
import banner3 from '../../../assets/restaurant/OIP.jpeg'
import banner4 from '../../../assets/restaurant/R (2).jpeg'
const AutoplaySlider = withAutoplay(AwesomeSlider);
const Banner = () => {
    return (
        <div className='mb-10'>
          <AutoplaySlider
        animation="foldOutAnimation" // Animation effect
        play={true} // Enables autoplay
        cancelOnInteraction={false} // Keeps autoplay running after interactions
        interval={3000} // Time between slides (3000ms = 3s)
      >
        <div data-src={banner1} />
        <div data-src={banner2} />
        <div data-src={banner3} />
        <div data-src={banner4} />
      </AutoplaySlider>
        </div>
    );
};

export default Banner;