import { motion } from 'framer-motion'
import { People, UserTick, MessageText1, Messages1, ArrowRight } from 'iconsax-react'
import { HeroGeometric } from '@/components/ui/shape-landing-hero'
import { ParticleButton } from '@/components/ui/particle-button'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { useAuth } from '@/hooks/useAuth'
import { BOT_INVITE_URL, HOW_IT_WORKS_STEPS } from '@/lib/constants'

const features = [
  {
    icon: <People size={24} className="text-primary-400" />,
    title: 'Hoş Geldin & Görüşürüz',
    description: 'Yeni üyeleri özel mesajlarla karşıla, ayrılan üyelere veda mesajı gönder. Tamamen özelleştirilebilir.',
  },
  {
    icon: <UserTick size={24} className="text-primary-400" />,
    title: 'Oto Rol Sistemi',
    description: 'Sunucuya katılan üyelere otomatik rol ver. Birden fazla rol tanımlayabilirsin.',
  },
  {
    icon: <MessageText1 size={24} className="text-primary-400" />,
    title: 'Oto Cevap Sistemi',
    description: 'Belirli kelimelere otomatik yanıt ver. Sık sorulan sorulara anında cevap.',
  },
  {
    icon: <Messages1 size={24} className="text-primary-400" />,
    title: 'SA-AS Sistemi',
    description: 'Selamlaşma mesajlarına otomatik yanıt ver. Topluluğunu daha samimi yap.',
  },
]

const trustStats = [
  { label: 'Aktif Sunucu', value: '1200', suffix: '+' },
  { label: 'Toplam Kullanıcı', value: '50000', suffix: '+' },
  { label: 'İşlenen Komut', value: '1', suffix: 'M+' },
  { label: 'Çalışma Süresi', value: '99.9', suffix: '%' },
]

export function HomePage() {
  const { login } = useAuth()

  const handleAddBot = () => {
    window.open(BOT_INVITE_URL, '_blank')
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <HeroGeometric
        badge="Discord Bot Yönetim Paneli"
        title1="Discord sunucunu"
        title2="akıllı otomasyonlarla yönet"
      >
        <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
          Rolleri, logları, karşılama mesajlarını ve moderasyon kurallarını tek yerden yönet.
          Botun senin yerine çalışsın.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <ParticleButton
            successDuration={1000}
            variant="default"
            size="lg"
            onClick={login}
          >
            Discord ile Giriş Yap
          </ParticleButton>
          <ParticleButton
            successDuration={1000}
            variant="outline"
            size="lg"
            onClick={handleAddBot}
          >
            Botu Sunucuya Ekle
          </ParticleButton>
        </div>

        <p className="mt-6 text-sm text-slate-500">
          Tamamen ücretsiz başlangıç, gelişmiş özellikler için esnek planlar
        </p>
      </HeroGeometric>

      {/* Features Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-50">
              Öne Çıkan Özellikler
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Sunucunu yönetmek için ihtiyacın olan tüm araçlar tek bir panelde
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-primary-500/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4 group-hover:bg-primary-500/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-50 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-neutral-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-50">
              Nasıl Çalışır?
            </h2>
            <p className="mt-4 text-slate-400">
              3 basit adımda sunucunu yönetmeye başla
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 mx-auto mb-4">
                  <span className="text-2xl font-bold">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-50 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-50">
              Binlerce Sunucunun Güvendiği Panel
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {trustStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-bold text-primary-400">
                  <AnimatedCounter value={stat.value} duration={2000} />
                  <span>{stat.suffix}</span>
                </p>
                <p className="text-slate-400 mt-2 text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 via-transparent to-transparent" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-50 mb-6">
              Hemen Başla
            </h2>
            <p className="text-slate-400 text-lg mb-10">
              Discord sunucunu bir sonraki seviyeye taşımaya hazır mısın?
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={login}
                className="group inline-flex items-center gap-2 px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-full transition-all duration-300"
              >
                Başla
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
