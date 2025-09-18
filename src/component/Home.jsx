import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";

// Plant SVG Component
const PlantLeaf = ({ style = {}, className = "" }) => (
  <svg
    viewBox="0 0 320 180"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    className={className}
    style={style}
  >
    <path
      d="M210 155 Q220 80 310 60 Q215 40 170 65 Q95 130 210 155 Z"
      fill="#d1dbd2"
      stroke="#bbc7bd"
      strokeWidth="5"
      opacity="0.9"
    />
    <path
      d="M190 175 Q198 100 270 85 Q110 120 180 165 Z"
      fill="#e2ece4"
      stroke="#bbc7bd"
      strokeWidth="4"
      opacity="0.7"
    />
    <rect
      x="200"
      y="155"
      width="20"
      height="65"
      rx="10"
      fill="#c2d3c7"
      opacity="0.7"
      transform="rotate(-12 200 155)"
    />
  </svg>
);

function Home() {
  const [rotation, setRotation] = useState(0);
  const btnRef = useRef(null);
  const [btnTransform, setBtnTransform] = useState("");
  const wrapRef = useRef(null);

  useEffect(() => {
    // Scroll rotation effect for leaf
    const onScroll = () => {
      const maxRotation = 30;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction = docHeight ? scrollTop / docHeight : 0;
      setRotation(-maxRotation + scrollFraction * 2 * maxRotation);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // GSAP FollowBoxes animation
  useEffect(() => {
    if (!wrapRef.current) return;

    const FollowBox = wrapRef.current.querySelectorAll(".FollowBox");

    gsap.set(FollowBox, {
      xPercent: -50,
      yPercent: -50,
      scale: 0,
      position: "absolute",
      top: 0,
      left: 0,
      width: 100,
      height: 100,
      backgroundColor: "#74f5a1",
      borderRadius: "8px",
      pointerEvents: "none",
    });

    const mapper = gsap.utils.mapRange(0, 30, 0, 1);
    const clamp = gsap.utils.clamp(0, 1);

    const onMouseMove = (e) => {
      const speed = Math.abs(e.movementX) + Math.abs(e.movementY);
      const mappedSpeed = mapper(speed);

      gsap.to(FollowBox, {
        duration: 0.5,
        overwrite: "auto",
        x: e.clientX,
        y: e.clientY,
        stagger: 0.1,
        ease: "none",
      });

      gsap.to(FollowBox, {
        ease: "none",
        duration: 0.3,
        overwrite: "auto",
        stagger: 0.1,
        scale: clamp(mappedSpeed),
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  // Green arrow 3D tilt on hover
  const handleMouseMove = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 15;
    const rotateY = ((centerX - x) / centerX) * 15;
    setBtnTransform(`perspective(200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`);
  };

  const handleMouseLeave = () => {
    setBtnTransform("");
  };

  return (
    <>
    <section
      className="relative bg-[#f0f0f0] min-h-screen flex flex-col justify-start px-6 md:px-16 pt-8 z-10"
      style={{ position: "relative" }}
    >
      {/* FollowBoxes behind content */}
      <div
        id="Wrap"
        ref={wrapRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div className="FollowBox" style={{ zIndex: 4 }}></div>
        <div className="FollowBox" style={{ zIndex: 3 }}></div>
        <div className="FollowBox" style={{ zIndex: 2 }}></div>
        <div className="FollowBox" style={{ zIndex: 1 }}></div>
      </div>

      {/* Content */}
      <span className="inline-flex items-center text-sm font-medium text-black mb-5">
        <span className="h-3 w-3 bg-green-400 rounded-full mr-2"></span>
        B2B Marketing Agency
      </span>

      <h1 className="relative text-[3.2rem] md:text-[5rem] font-bold leading-[1.07] text-black max-w-6xl tracking-tight mb-6">
        We build <span className="italic font-serif font-normal">high-performing</span>
        <br />
        marketing engines for
        <br />
        <span className="block mt-2">B2B Brands</span>
      </h1>

      <div className="max-w-2xl text-lg text-black mt-6 mb-10">
        We build, optimize, and scale marketing engines that generate pipeline and improve marketing ROI.
      </div>

      <div className="flex items-center mt-1">
        <span className="font-semibold text-[#000]" style={{ opacity: 0.7 }}>
          Discover more
        </span>
        <span
          ref={btnRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-8 h-8 rounded-md bg-[#74f5a1] flex items-center text-black justify-center ml-2 cursor-pointer transition-transform duration-100"
          style={{ opacity: 0.7, transform: btnTransform }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 8v6M15 13l-3 3-3-3"
              stroke="#5a8dae"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <div className="absolute bottom-8 right-8 w-[345px] h-[170px] bg-white rounded-xl shadow flex p-4 items-start z-10">
        <div className="flex flex-col justify-between flex-1 min-w-0 h-full">
          <div
            className="text-[17px] font-medium text-black leading-snug mb-3"
            style={{ opacity: 0.8, lineHeight: "1.3" }}
          >
            54% increase in
            <br />
            pipeline with Demand
            <br />
            Generation strategy
          </div>
          <div className="flex items-center justify-between mt-auto">
            <span className="font-extrabold text-[17px] tracking-tight text-black mr-2" style={{ fontFamily: "inherit" }}>
              storyteq
            </span>
            <span className="w-7 h-7 flex items-center justify-center rounded-md bg-[#7eecc4] ml-1">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M12 8v8M16 16l-4 4-4-4" stroke="#14875c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
        <div className="w-[130px] h-full rounded-md overflow-hidden bg-[#3135a4] flex items-center justify-center ml-4">
          <img
            src="https://cdn.prod.website-files.com/67bd789ea8377ea95b1724ad/6863e1a7d3e379059672b955_3-p-500.avif"
            alt="Campaign creative"
            className="object-cover w-full h-full"
            draggable="false"
            style={{ borderRadius: "7px" }}
          />
        </div>
      </div>

      <div
        className="absolute right-0 bottom-0 md:w-1/3 w-1/2 opacity-45 pointer-events-none"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: "transform 0.13s linear",
        }}
      >
        <PlantLeaf />
      </div>
    </section>


    <section>
       <div style={{
      minHeight: '50vh',
      background: '#fafbfb',
      position: 'relative',
      fontFamily: '"Playfair Display",serif, Arial, sans-serif',
      padding: '60px 0 0 0',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', maxWidth: '1100px', margin: '0 auto', minHeight: '500px'}}>
        {/* Left Content */}
        <div style={{flex: '1 1 60%', paddingRight: '30px'}}>
          <div style={{display: 'flex', alignItems: 'center', marginBottom: 20}}>
            {/* Icon */}
            <svg width="22" height="16" viewBox="0 0 20 20" fill="none" style={{marginRight: 8}}>
              <rect width="16" height="16" rx="3" fill="#42F6A0"/>
            </svg>
            <span style={{fontWeight: '600', fontSize: 18, color: '#2d2d2d'}}>Results</span>
          </div>
          <h1 style={{
            fontSize: 54,
            lineHeight: 1.05,
            marginTop: 0,
            marginBottom: 16,
            fontWeight: 700,
            color: '#202020'
          }}>
            100+ B2B Companies<br/>
            trusted us to improve<br/>
            <span style={{fontWeight: 700, color: '#202020'}}>their</span> <span style={{fontStyle: 'italic'}}>marketing</span>
          </h1>
        </div>
        {/* Right Content */}
        <div style={{flex: '1 1 40%', paddingLeft: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 350}}>
          <div style={{fontSize: 19, color: '#2d2d2d', marginBottom: 30}}>
            More than 100 B2B companies worldwide trusted us to improve their marketing engine and marketing ROI.
          </div>
          <div>
            <button style={{
              padding: '10px 22px',
              borderRadius: 10,
              border: 'none',
              background: '#f9f9f9',
              color: '#1e1e1e',
              fontWeight: '600',
              fontSize: 18,
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(36,36,36,0.08)'
            }}>
              Explore all results
              <span style={{
                marginLeft: 7,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 28,
                height: 28,
                background: '#42F6A0',
                borderRadius: 6
              }}>
                <svg width="16" height="16" fill="none" stroke="#000" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>
        </div>
        {/* Floating background squares */}
        <div style={{
          position: 'absolute',
          top: 32,
          left: '56%',
          zIndex: 0
        }}>
          <svg width="150" height="100" style={{display: 'block'}}>
            <rect x="0" y="0" width="54" height="54" fill="#DFFEF2"/>
            <rect x="58" y="0" width="28" height="28" fill="#DFFEF2"/>
            <rect x="46" y="60" width="30" height="30" fill="#DFFEF2"/>
          </svg>
        </div>
      </div>
      {/* Carousel arrow buttons */}
      <div style={{
        position: 'absolute',
        right: 40,
        bottom: 540,
        display: 'flex',
        gap: '15px'
      }}>
        <button style={{
          width: 44,
          height: 44,
          background: '#ededed',
          borderRadius: 8,
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 6,
          cursor: 'pointer'
        }}>
          <svg width="17" height="17" fill="none" stroke="#636363" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 12 12">
            <path d="M8 2L4 6l4 4"/>
          </svg>
        </button>
        <button style={{
          width: 44,
          height: 44,
          background: '#222',
          borderRadius: 8,
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer'
        }}>
          <svg width="17" height="17" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 12 12">
            <path d="M4 2l4 4-4 4"/>
          </svg>
        </button>
      </div>

    {/* Results Cards Section */}
    <div style={{
      display: 'flex',
      gap: '22px',
      margin: '80px auto 0 auto',
      maxWidth: '1200px',
      justifyContent: 'center',
      alignItems: 'flex-start'
    }}>
      {/* Card 1 */}
      <div style={{
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 1px 2.5px rgba(36,36,36,0.08)',
        border: '1.5px solid #f2f2f2',
        width: '380px',
        minHeight: '200px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden'
      }}>
        <div style={{padding: '32px 24px 14px 24px', minHeight: 90}}>
          <img src="https://dummyimage.com/112x44/fff/000000&text=cpp" alt="cpp logo" style={{height: 44}}/>
        </div>
        <div style={{display:'flex'}}>
          <div style={{
            flex: 1,
            background: '#f6f6f6',
            padding: '18px 14px 14px 18px',
            fontWeight: 700
          }}>
            <span style={{fontSize: 28}}>200%</span>
            <div style={{
              fontWeight: 400,
              fontSize: 15,
              marginTop: 8
            }}>More inbound sales calls</div>
          </div>
          <div style={{
            flex: 1,
            background: '#f6f6f6',
            padding: '18px 14px 14px 18px',
            fontWeight: 700,
            borderLeft: '2px solid #fff'
          }}>
            <span style={{fontSize: 28}}>53%</span>
            <div style={{
              fontWeight: 400,
              fontSize: 15,
              marginTop: 8
            }}>More qualified pipeline</div>
          </div>
        </div>
      </div>
      {/* Card 2 */}
      <div style={{
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 1px 2.5px rgba(36,36,36,0.08)',
        border: '1.5px solid #f2f2f2',
        width: '380px',
        minHeight: '200px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden'
      }}>
        <div style={{padding: '32px 24px 14px 24px', minHeight: 90}}>
          <img src="https://dummyimage.com/134x36/fff/000000&text=bluebird" alt="bluebird logo" style={{height: 36}}/>
        </div>
        <div style={{display:'flex'}}>
          <div style={{
            flex: 1,
            background: '#f6f6f6',
            padding: '18px 14px 14px 18px',
            fontWeight: 700
          }}>
            <span style={{fontSize: 28}}>60+</span>
            <div style={{
              fontWeight: 400,
              fontSize: 15,
              marginTop: 8
            }}>Inbound Leads</div>
          </div>
          <div style={{
            flex: 1,
            background: '#f6f6f6',
            padding: '18px 14px 14px 18px',
            fontWeight: 700,
            borderLeft: '2px solid #fff'
          }}>
            <span style={{fontSize: 28}}>66%</span>
            <div style={{
              fontWeight: 400,
              fontSize: 15,
              marginTop: 8
            }}>Win rate</div>
          </div>
        </div>
      </div>
      {/* Card 3 */}
      <div style={{
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 1px 2.5px rgba(36,36,36,0.08)',
        border: '1.5px solid #f2f2f2',
        width: '380px',
        minHeight: '200px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden'
      }}>
        <div style={{padding: '32px 24px 14px 24px', minHeight: 90}}>
          <img src="https://dummyimage.com/122x24/fff/cccccc&text=FOCUS-ON" alt="focus-on logo" style={{height: 24}}/>
        </div>
        <div style={{display:'flex'}}>
          <div style={{
            flex: 1,
            background: '#f6f6f6',
            padding: '18px 14px 14px 18px',
            fontWeight: 700
          }}>
            <span style={{fontSize: 28}}>12%</span>
            <div style={{
              fontWeight: 400,
              fontSize: 15,
              marginTop: 8
            }}>More Leads</div>
          </div>
          <div style={{
            flex: 1,
            background: '#f6f6f6',
            padding: '18px 14px 14px 18px',
            fontWeight: 700,
            borderLeft: '2px solid #fff'
          }}>
            <span style={{fontSize: 28}}>400%</span>
            <div style={{
              fontWeight: 400,
              fontSize: 15,
              marginTop: 8
            }}>High-intent Downloads</div>
          </div>
        </div>
      </div>
    </div>
    </div>



</section>
    </>

    



  );
}

export default Home;
