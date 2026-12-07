import { useEffect, useState } from "react";
import {
  motion as Motion,
  useAnimation,
  useMotionValue,
  useTransform,
} from "motion/react";

const RollingGallery = ({
  autoplay = false,
  pauseOnHover = false,
  images = [],
}) => {
  const [isScreenSizeSm, setIsScreenSizeSm] = useState(
    window.innerWidth <= 640
  );
  const [isDragging, setIsDragging] = useState(false);
  const rotation = useMotionValue(0);
  const controls = useAnimation();
  const transform = useTransform(
    rotation,
    value => `rotate3d(0,1,0,${value}deg)`
  );

  useEffect(() => {
    const handleResize = () => setIsScreenSizeSm(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const startInfiniteSpin = startAngle => {
    controls.start({
      rotateY: [startAngle, startAngle - 360],
      transition: {
        duration: 20,
        ease: "linear",
        repeat: Infinity,
      },
    });
  };

  useEffect(() => {
    if (autoplay) {
      startInfiniteSpin(rotation.get());
    } else {
      controls.stop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay]);

  if (images.length === 0) return null;

  const cylinderWidth = isScreenSizeSm ? 1400 : 2400;
  const faceCount = images.length;
  const faceWidth = (cylinderWidth / faceCount) * 1.5;
  const radius = cylinderWidth / (2 * Math.PI);
  const dragFactor = 0.05;

  const handleUpdate = latest => {
    if (typeof latest.rotateY === "number") {
      rotation.set(latest.rotateY);
    }
  };

  const handleDrag = (_, info) => {
    setIsDragging(true);
    controls.stop();
    rotation.set(rotation.get() + info.offset.x * dragFactor);
  };

  const handleDragEnd = (_, info) => {
    const finalAngle = rotation.get() + info.velocity.x * dragFactor;
    rotation.set(finalAngle);

    if (autoplay) {
      startInfiniteSpin(finalAngle);
    }

    setTimeout(() => setIsDragging(false), 100);
  };

  const handleMouseEnter = () => {
    if (autoplay && pauseOnHover) {
      controls.stop();
    }
  };

  const handleMouseLeave = () => {
    if (autoplay && pauseOnHover) {
      startInfiniteSpin(rotation.get());
    }
  };

  const handleCardClick = link => {
    if (!isDragging && link) {
      window.open(link, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      <div className="flex h-full items-center justify-center [perspective:1000px] [transform-style:preserve-3d]">
        <Motion.div
          drag="x"
          dragElastic={0}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          animate={controls}
          onUpdate={handleUpdate}
          style={{
            transform,
            rotateY: rotation,
            width: cylinderWidth,
            transformStyle: "preserve-3d",
          }}
          className="flex min-h-[200px] cursor-grab items-center justify-center [transform-style:preserve-3d]"
        >
          {images.map((item, index) => (
            <div
              key={item.url || index}
              className="group absolute flex h-fit items-center justify-center p-[2%]"
              style={{
                width: `${faceWidth}px`,
                transform: `rotateY(${(360 / faceCount) * index}deg) translateZ(${radius}px)`,
                backfaceVisibility: "hidden",
              }}
              onClick={() => handleCardClick(item.link)}
            >
              <div className="relative cursor-pointer overflow-hidden rounded-[20px]">
                <img
                  src={item.url}
                  alt={item.title}
                  className="h-[320px] w-[240px] rounded-[20px] border-[4px] border-white object-cover transition-all duration-300 ease-out group-hover:scale-105 sm:h-[260px] sm:w-[200px] md:h-[320px] md:w-[240px]"
                />
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 translate-y-full rounded-b-[16px] bg-gradient-to-t from-black/90 via-black/70 to-transparent px-4 pb-4 pt-12 transition-transform duration-300 group-hover:translate-y-0">
                  <span className="block text-center text-lg font-semibold text-white">
                    {item.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </Motion.div>
      </div>
    </div>
  );
};

export default RollingGallery;
