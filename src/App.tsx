import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Grid3X3, 
  Mail, 
  MessageCircle,
  ChevronDown,
  Palette,
  Layers,
  Zap
} from 'lucide-react';

interface Artwork {
  id: number;
  title: string;
  category: string;
  image: string;
  size: string;
}

const artworks: Artwork[] = [
  { id: 1, title: "MARD 色号图纸 1", category: "动漫", image: "https://conversation.cdn.meoo.host/conversations/303331260800167936/image/2026-04-17/1776394690399-313_MARD-_1__-_副本.jpg?auth_key=e39fcdc6829d32b9f162a45bf75ce419628551eaa3248e8582263fc5e1c4516e", size: "72x72" },
  { id: 2, title: "MARD 色号图纸 2", category: "动漫", image: "https://conversation.cdn.meoo.host/conversations/303331260800167936/image/2026-04-17/1776394821612-bead-grid-38x39-keys-palette_MARD.png?auth_key=07bb7ff7ada3f8807f10a9d0fe15e54a62fb3b447beca69118192b3cf2b8ba5d", size: "38x39" },
  { id: 3, title: "MARD 色号图纸 3", category: "动漫", image: "https://conversation.cdn.meoo.host/conversations/303331260800167936/image/2026-04-17/1776394832575-31442-keys-palette_MARD_-_副本.jpg?auth_key=e68914ac36bab27e3de9583a8da3d5b0645c55ae5ac9d96cc2eb79d01895ed5b", size: "72x72" },
  { id: 4, title: "MARD 色号图纸 4", category: "动漫", image: "https://conversation.cdn.meoo.host/conversations/303331260800167936/image/2026-04-17/1776394822212-32144e_MARD.jpg?auth_key=85506e0faeebafa5efbfb5babf6dba649a0672124a898726c8c748c114056b02", size: "72x72" },
  { id: 5, title: "复古游戏机", category: "游戏", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop", size: "44x44" },
  { id: 6, title: "像素寿司", category: "美食", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d6c3?w=400&h=400&fit=crop", size: "32x32" },
  { id: 7, title: "像素玫瑰", category: "植物", image: "https://images.unsplash.com/photo-1496062031456-07b8f162a322?w=400&h=400&fit=crop", size: "28x28" },
  { id: 8, title: "像素火箭", category: "科幻", image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=400&h=400&fit=crop", size: "38x38" },
];

const categories = ["全部", "动物", "科幻", "风景", "动漫", "游戏", "美食", "植物"];

function MouseGlow() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(34, 197, 94, 0.08), transparent 40%)`,
      }}
    />
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
        style={{ y: y1 }}
      />
      
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div 
        className="relative z-10 text-center px-4"
        style={{ y: y2, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
            <Sparkles className="w-4 h-4" />
            创意拼豆图纸设计
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-green-400">
            像素艺术
          </span>
          <br />
          <span className="text-green-400">作品集</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          每一颗拼豆都是创意的结晶，每一张图纸都承载着独特的故事
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#gallery"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-green-500 text-slate-950 font-semibold rounded-full hover:bg-green-400 transition-all duration-300 hover:scale-105"
          >
            <Grid3X3 className="w-5 h-5" />
            浏览作品
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 border border-slate-700 text-white font-semibold rounded-full hover:border-green-500 hover:text-green-400 transition-all duration-300"
          >
            <Mail className="w-5 h-5" />
            获取图纸
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-6 h-6 text-slate-500" />
      </motion.div>
    </section>
  );
}

function ArtworkCard({ artwork, index }: { artwork: Artwork; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, rotateY: 5, rotateX: -5 }}
      className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-green-500/50 transition-all duration-500 cursor-pointer"
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
    >
      <div className="aspect-square relative overflow-hidden">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        
        <div className="absolute inset-0 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="text-center p-4">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center">
              <Layers className="w-8 h-8 text-green-400" />
            </div>
            <p className="text-slate-300 text-sm">图纸已模糊处理</p>
            <p className="text-green-400 text-xs mt-2">联系微信获取完整版</p>
          </div>
        </div>

        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-700 text-xs text-slate-300">
          {artwork.size}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-1 rounded bg-green-500/10 text-green-400 text-xs">
            {artwork.category}
          </span>
        </div>
        <h3 className="text-white font-semibold text-lg group-hover:text-green-400 transition-colors duration-300">
          {artwork.title}
        </h3>
      </div>
    </motion.div>
  );
}

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const filteredArtworks = activeCategory === "全部" 
    ? artworks 
    : artworks.filter(a => a.category === activeCategory);

  return (
    <section id="gallery" className="py-24 px-4 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm mb-6">
            <Palette className="w-4 h-4" />
            作品展示
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            精选拼豆图纸
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            每一张图纸都经过精心设计，预览图已做模糊处理，获取完整图纸请联系微信：FFFYSD
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-green-500 text-slate-950'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-green-500/50 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredArtworks.map((artwork, index) => (
              <ArtworkCard key={artwork.id} artwork={artwork} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: Grid3X3,
      title: "精准像素",
      description: "每张图纸都经过精确计算，确保拼豆作品完美呈现"
    },
    {
      icon: Palette,
      title: "丰富配色",
      description: "提供完整的色号对照表，轻松找到对应颜色的拼豆"
    },
    {
      icon: Zap,
      title: "即时获取",
      description: "联系后即可获得高清完整图纸，支持多种格式"
    }
  ];

  return (
    <section className="py-24 px-4 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-green-500/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-4 bg-slate-950 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm mb-6">
            <MessageCircle className="w-4 h-4" />
            获取图纸
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            联系获取完整图纸
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            添加微信 <span className="text-green-400 font-semibold">FFFYSD</span>，获取更多精美拼豆图纸
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-800"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">联系方式</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">微信号</p>
                    <p className="text-white font-semibold text-lg">FFFYSD</p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-slate-950 border border-slate-800">
                  <p className="text-slate-300 mb-4">添加微信后您可以：</p>
                  <ul className="space-y-2 text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      获取高清完整图纸
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      查看详细色号对照表
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      定制专属拼豆图纸
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      加入拼豆爱好者社群
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-6">留言咨询</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-slate-400 text-sm mb-2">您的称呼</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none transition-colors duration-300"
                    placeholder="请输入您的称呼"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">联系邮箱</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none transition-colors duration-300"
                    placeholder="请输入您的邮箱"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">留言内容</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:border-green-500 focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="请输入您想咨询的内容..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-green-500 text-slate-950 font-semibold rounded-xl hover:bg-green-400 transition-all duration-300 hover:scale-[1.02]"
                >
                  {submitted ? '提交成功！' : '提交留言'}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-4 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center">
              <Grid3X3 className="w-5 h-5 text-green-400" />
            </div>
            <span className="text-white font-semibold">像素艺术作品集</span>
          </div>
          
          <p className="text-slate-500 text-sm">
            联系微信：FFFYSD | 获取更多精美拼豆图纸
          </p>
          
          <p className="text-slate-600 text-sm">
            2024 All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <MouseGlow />
      <Hero />
      <Gallery />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}
