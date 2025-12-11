import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home2 } from 'iconsax-react'
import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-9xl font-bold text-primary-500/20">404</h1>
        <h2 className="text-3xl font-bold text-dark-100 -mt-4">Sayfa Bulunamadı</h2>
        <p className="text-dark-400 mt-4 max-w-md mx-auto">
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
        </p>
        <Link to="/" className="inline-block mt-8">
          <Button variant="primary" leftIcon={<Home2 size={18} />}>
            Ana Sayfaya Dön
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
