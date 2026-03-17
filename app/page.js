'use client'

import { motion } from 'framer-motion'
import styles from './page.module.css'

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.23, 1, 0.320, 1] }
  }

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  }

  const todaysMenu = [
    { name: "Garlic Butter Prawns", description: "Succulent prawns sautéed with fresh garlic, herbs and brown butter", price: "$16.99", image: "🦐" },
    { name: "Truffle Parmesan Pasta", description: "Handmade pasta with black truffle, aged parmesan, and fresh basil", price: "$14.99", image: "🍝" },
    { name: "Pan-Seared Salmon", description: "Wild-caught salmon fillet with lemon dill sauce and roasted vegetables", price: "$18.99", image: "🐟" },
    { name: "Chocolate Lava Cake", description: "Warm dark chocolate cake with molten center and vanilla ice cream", price: "$7.99", image: "🍰" }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  }

  return (
    <main className={styles.main}>
      <motion.nav
        className={styles.nav}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="container">
          <div className={styles.navContent}>
            <motion.h2
              className={styles.logo}
              whileHover={{ scale: 1.05 }}
            >
              Kitchen Studio
            </motion.h2>
            <motion.button
              className={styles.navButton}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Order Now
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <section className={styles.hero}>
        <div className="container">
          <motion.div
            className={styles.heroContent}
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            <motion.span
              variants={fadeInUp}
              className={styles.heroLabel}
            >
              Premium Daily Cuisine
            </motion.span>
            <motion.h1 variants={fadeInUp} className={styles.heroTitle}>
              Artisanal Meals
              <br />
              <span className={styles.gradient}>Crafted Daily</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className={styles.heroSubtitle}>
              Experience the finest home-prepared cuisine. Every dish is carefully crafted with premium ingredients and served fresh to your table.
            </motion.p>
            <motion.div variants={fadeInUp} className={styles.heroButtons}>
              <motion.button
                className={styles.primaryButton}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                View Today's Menu
              </motion.button>
              <motion.button
                className={styles.secondaryButton}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                How It Works
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className={styles.floatingEmoji}
          animate={{
            y: [0, -30, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🍳
        </motion.div>
      </section>

      <section className={styles.menuSection}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.sectionHeader}>
              <span className={styles.badge}>Today's Selection</span>
              <h2>What's on the Menu</h2>
              <p>Carefully selected ingredients, expertly prepared and ready for your enjoyment</p>
            </div>
          </motion.div>

          <motion.div
            className={styles.menuGrid}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {todaysMenu.map((item, index) => (
              <motion.div
                key={index}
                className={styles.menuCard}
                variants={fadeInUp}
                whileHover={{
                  y: -10,
                }}
              >
                <motion.div
                  className={styles.menuIcon}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  {item.image}
                </motion.div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className={styles.menuPrice}>
                  <span className={styles.price}>{item.price}</span>
                  <motion.button
                    className={styles.addButton}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Order
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className={styles.howItWorks}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className={styles.centerTitle}>Our Process</h2>
            <p className={styles.centerSubtitle}>Three simple steps to your perfect meal</p>
          </motion.div>

          <motion.div
            className={styles.stepsGrid}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div className={styles.step} variants={fadeInUp}>
              <motion.div
                className={styles.stepNumber}
                whileHover={{ scale: 1.15 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                01
              </motion.div>
              <h3>Browse Menu</h3>
              <p>Check out today's carefully curated selection of premium dishes</p>
            </motion.div>

            <motion.div className={styles.step} variants={fadeInUp}>
              <motion.div
                className={styles.stepNumber}
                whileHover={{ scale: 1.15 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                02
              </motion.div>
              <h3>Place Order</h3>
              <p>Select your items and place your order before the daily cutoff time</p>
            </motion.div>

            <motion.div className={styles.step} variants={fadeInUp}>
              <motion.div
                className={styles.stepNumber}
                whileHover={{ scale: 1.15 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                03
              </motion.div>
              <h3>Enjoy Fresh</h3>
              <p>Pick up fresh-prepared meals or have them delivered to your door</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className={styles.features}>
        <div className="container">
          <motion.div
            className={styles.featuresGrid}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div
              className={styles.featureCard}
              variants={fadeInUp}
            >
              <div className={styles.featureIcon}>✨</div>
              <h3>Premium Ingredients</h3>
              <p>Only the finest, freshest ingredients sourced daily from trusted suppliers</p>
            </motion.div>

            <motion.div
              className={styles.featureCard}
              variants={fadeInUp}
            >
              <div className={styles.featureIcon}>👨‍🍳</div>
              <h3>Expert Preparation</h3>
              <p>Crafted by experienced chefs using time-honored cooking techniques</p>
            </motion.div>

            <motion.div
              className={styles.featureCard}
              variants={fadeInUp}
            >
              <div className={styles.featureIcon}>🎯</div>
              <h3>Daily Fresh</h3>
              <p>Different menu every day, never repetitive, always exciting</p>
            </motion.div>

            <motion.div
              className={styles.featureCard}
              variants={fadeInUp}
            >
              <div className={styles.featureIcon}>🚚</div>
              <h3>Quick Service</h3>
              <p>Convenient pickup or fast delivery to your home or office</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <motion.div
            className={styles.ctaContent}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2>Ready to Taste Excellence?</h2>
            <p>Don't miss today's exceptional menu. Order now before the kitchen closes.</p>
            <motion.button
              className={styles.ctaButton}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Order Today
            </motion.button>
          </motion.div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div>
              <h3>Kitchen Studio</h3>
              <p>Premium meals prepared fresh daily</p>
            </div>
            <div className={styles.footerLinks}>
              <a href="#">About Us</a>
              <a href="#">Today's Menu</a>
              <a href="#">Pricing</a>
              <a href="#">Contact</a>
              <a href="#">FAQ</a>
              <a href="#">Testimonials</a>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2024 Kitchen Studio. Crafted with care and passion.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
