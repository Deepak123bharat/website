import React from "react";
import { motion } from "framer-motion";
import { usePlayback } from "../components/Artwork";

const MotionWrap = (Component, className) => function SectionContent() {
  const { playing } = usePlayback();
  return <motion.div className={`${className} app__flex`} initial={false}
    whileInView={playing ? { y: [9, 0] } : undefined} viewport={{ once: true }}
    transition={{ duration: 0.35, ease: "easeOut" }}><Component /></motion.div>;
};

export default MotionWrap;
