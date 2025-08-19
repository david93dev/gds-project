import hero from '../../assets/hero-bg2.jpg';

const Hero = () => {
  return (
    <section
    id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden tech-grid"
      style={{
        background: `linear-gradient(135deg, rgba(11, 15, 23, 0.95), rgba(30, 64, 175, 0.8)), url(${hero})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        
            
        

    </section>
  )
}

export default Hero