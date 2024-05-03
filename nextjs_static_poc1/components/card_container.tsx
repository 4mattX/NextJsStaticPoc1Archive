// CardContainer.tsx
'use client';
import React, { useState, useRef, useEffect } from 'react';
import CustomCard from './card';

interface CardContainerProps {
  cards: Array<{ name: string, content: string, footer: string }>;
}

const CardContainer = ({ cards }: CardContainerProps) => {
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startAngle = useRef(0);
  const startPos = useRef(0);

  const normalizeAngle = (angle: number) => {
    while (angle < 0) angle += 360;
    while (angle >= 360) angle -= 360;
    return angle;
  };

  const calculateTransformProperties = (index: number) => {
    const totalCards = cards.length;
    const cardAngle = 360 / totalCards * index;
    const currentAngle = cardAngle + angle;
    const radianAngle = (currentAngle * Math.PI) / 180;
    const zIndex = Math.floor(Math.cos(radianAngle) * 100) + 100;
    const scale = 0.8 + Math.cos(radianAngle) * 0.2;
    return {
      zIndex,
      scale,
      transform: `translateX(-50%) rotateY(${currentAngle}deg) translateZ(200px) scale(${scale})`,
    };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
    startPos.current = e.clientX;
    startAngle.current = angle;
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (dragging) {
      const diff = e.clientX - startPos.current;
      const dragAngle = (diff / window.innerWidth) * 360;
      const speedMultiplier = 2; 
      const newAngle = startAngle.current + dragAngle * speedMultiplier;
      setAngle(newAngle);
    }
  };

  const handleMouseUp = () => {
    setDragging(false);
    const cardAngle = 360 / cards.length;
    const normalizedCurrentAngle = normalizeAngle(angle);
    const nearestIndex = Math.round(normalizedCurrentAngle / cardAngle);
    const nearestAngle = nearestIndex * cardAngle;

    // Calculate the shortest rotation direction
    const diff = normalizeAngle(nearestAngle - normalizedCurrentAngle);
    const shortestRotation = diff > 180 ? diff - 360 : diff;

    setAngle(angle + shortestRotation);
  };

  const handleMouseMoveEvent = useRef(handleMouseMove);
  const handleMouseUpEvent = useRef(handleMouseUp);

  // Update refs on each render
  useEffect(() => {
    handleMouseMoveEvent.current = handleMouseMove;
    handleMouseUpEvent.current = handleMouseUp;
  });

  useEffect(() => {
    const handleMouseMoveEventLocal = handleMouseMoveEvent.current;
    const handleMouseUpEventLocal = handleMouseUpEvent.current;

    if (dragging) {
      window.addEventListener('mousemove', handleMouseMoveEventLocal);
      window.addEventListener('mouseup', handleMouseUpEventLocal);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMoveEventLocal);
      window.removeEventListener('mouseup', handleMouseUpEventLocal);
    };
  }, [dragging, angle]);

  return (
    <div
      className="relative carousel-container w-full h-full"
      onMouseDown={handleMouseDown}
      style={{
        userSelect: 'none',
        cursor: dragging ? 'grabbing' : 'grab',
      }}
    >
      {cards.map((card, index) => {
        const { zIndex, scale, transform } = calculateTransformProperties(index);
        return (
          <div
            key={index}
            className="carousel-card absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              transform,
              transformStyle: 'preserve-3d',
              zIndex,
              userSelect: 'none',
              transition: dragging ? 'none' : 'transform 0.4s ease',
            }}
          >
            <CustomCard name={card.name} content={card.content} footer={card.footer} />
          </div>
        );
      })}
    </div>
  );
};

export default CardContainer;
