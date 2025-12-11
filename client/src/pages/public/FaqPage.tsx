import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown2, SearchNormal1 } from 'iconsax-react'
import { FAQ_ITEMS } from '@/lib/constants'
import { cn } from '@/lib/utils'

function AccordionItem({ question, answer, isOpen, onClick }: {
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
}) {
  return (
    <div className="rounded-xl overflow-hidden bg-neutral-900/50 border border-neutral-800/50 hover:border-neutral-700/50 transition-colors">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 text-left transition-colors"
      >
        <span className="font-medium text-slate-100 pr-4">{question}</span>
        <ArrowDown2
          size={18}
          className={cn('text-slate-500 transition-transform flex-shrink-0', isOpen && 'rotate-180')}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-5 pb-5 text-slate-400 text-sm leading-relaxed border-t border-neutral-800/50 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FaqPage() {
  const [openId, setOpenId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return FAQ_ITEMS
    const query = searchQuery.toLowerCase()
    return FAQ_ITEMS.filter(
      item =>
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query)
    )
  }, [searchQuery])

  return (
    <div className="min-h-screen py-20 bg-black">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-50 mb-4">Sıkça Sorulan Sorular</h1>
          <p className="text-slate-400">
            Aklına takılan sorulara burada cevap bulabilirsin.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <SearchNormal1 size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Soru ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-neutral-900/50 border border-neutral-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-primary-500/50 transition-colors"
            />
          </div>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
              >
                <AccordionItem
                  question={item.question}
                  answer={item.answer}
                  isOpen={openId === item.id}
                  onClick={() => setOpenId(openId === item.id ? null : item.id)}
                />
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-slate-500">Aramanızla eşleşen soru bulunamadı.</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
