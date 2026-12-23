import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      className="app-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div className="loader-brand">Sweet Cravings</div>
      <div className="loader-tagline">Made With Love, Baked For Memories</div>
      <div className="loader-bar">
        <div className="loader-bar-fill" />
      </div>
    </motion.div>
  )
}
