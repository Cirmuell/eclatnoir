import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import brandVideo from '@/assets/brand-video.mp4';

export const BrandVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting && videoRef.current) {
          videoRef.current.play();
          setIsPlaying(true);
        } else if (videoRef.current) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.5 }
    );

    const currentRef = videoRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="relative py-16 sm:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Experience</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light mb-4">
            The <span className="text-gradient-gold">Éclat Noir</span> Journey
          </h2>
          <div className="elegant-line w-24 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Video Container */}
          <div className="relative aspect-video overflow-hidden border border-border/30">
            <video
              ref={videoRef}
              src={brandVideo}
              className="w-full h-full object-cover"
              loop
              muted={isMuted}
              playsInline
            />

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/30 via-transparent to-background/30 pointer-events-none" />

            {/* Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between">
              <button
                onClick={togglePlay}
                className="flex items-center gap-3 text-foreground/80 hover:text-accent transition-colors group"
              >
                <span className="w-12 h-12 flex items-center justify-center border border-foreground/30 group-hover:border-accent transition-colors">
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                </span>
                <span className="hidden sm:inline text-xs uppercase tracking-widest">
                  {isPlaying ? 'Pause' : 'Play'}
                </span>
              </button>

              <button
                onClick={toggleMute}
                className="w-10 h-10 flex items-center justify-center text-foreground/60 hover:text-accent transition-colors"
              >
                {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </button>
            </div>

            {/* Decorative Frame */}
            <div className="absolute inset-4 sm:inset-6 border border-accent/20 pointer-events-none" />
          </div>

          {/* Caption */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center text-muted-foreground text-sm mt-6 max-w-2xl mx-auto"
          >
            Discover the artistry behind every bottle. From the rarest ingredients to the hands of master perfumers, 
            each fragrance is a masterpiece of olfactory excellence.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
