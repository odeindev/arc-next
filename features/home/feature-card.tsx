// features/home/feature-card.tsx

'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { FeatureItemProps } from '@/features/home/features-data';

type FeatureCardProps = FeatureItemProps & {
  index: number;
};

export const FeatureCard: React.FC<FeatureCardProps> = ({
  imgURL,
  title,
  description,
  index
}) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={cardVariants}
    >
      <div className="group flex items-start p-6 bg-gradient-to-b from-surface-hover/70 to-transparent hover:bg-surface-active/40 transition-all duration-300 ease-out rounded-lg hover:shadow-[0_5px_15px_color-mix(in_srgb,var(--color-scrim)_20%,transparent)] h-full hover:scale-105">
        <div className="flex-shrink-0 mr-5">
          <Image 
            src={imgURL} 
            alt={title} 
            className="w-12 h-12 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_color-mix(in_srgb,var(--color-glow)_60%,transparent)]" 
            width={48} 
            height={48}
            loading="lazy"
          />
        </div>
        <div className="flex-1 transition-all duration-300 group-hover:translate-y-[-2px]">
          <h3 className="text-primary font-bold text-xl mb-3 group-hover:text-primary-soft">
            {title}
          </h3>
          <p className="text-fg font-base text-base leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
