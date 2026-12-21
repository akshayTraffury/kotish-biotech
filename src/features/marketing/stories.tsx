"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/ui/brand";
import { CloseButton, Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { Eyebrow } from "@/components/ui/section-heading";
import { products } from "@/features/catalogue/catalogue";

const kotishCount = products.filter(product => product.range === "kotish-biotech").length;
const dermaCount = products.length - kotishCount;
const slides = [
  { image: "physician", title: "Our approach to care", description: "Since 2018, Kotish Biotech has worked to make healthcare more affordable and accessible." },
  { image: "lab", title: "Quality assurance", description: "Our quality assurance team checks products against quality standards and international guidelines." },
  { image: "doctor", title: "Two product ranges", description: `Explore ${kotishCount} Kotish Biotech products and ${dermaCount} Ayutics Derma products, from medicines to personal care.` },
];
const chapterLength = 6;
const duration = chapterLength * slides.length;
const asset = (name: string) => `/assets/${name}.png`;
const slideAt = (index: number) => (index + slides.length) % slides.length;

function StoryDialog({ first, onClose }: { first: number; onClose: () => void }) {
  const [elapsed, setElapsed] = useState(first * chapterLength);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const finished = elapsed >= duration;
  const index = Math.min(slides.length - 1, Math.floor(elapsed / chapterLength));
  const slide = slides[index];

  useEffect(() => {
    if (!playing || finished) return;
    let lastTick = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = (now - lastTick) / 1000;
      lastTick = now;
      setElapsed(value => Math.min(duration, value + delta));
    }, 100);
    return () => window.clearInterval(timer);
  }, [finished, playing]);

  return (
    <Dialog id="film" className="overlay" label="Kotish Biotech introduction" open onClose={onClose}>
      <CloseButton />
      <div className={`movie ${index === 2 ? "green" : ""}`}>
        <Image src={asset(slide.image)} alt="" fill sizes="(max-width: 850px) 92vw, 790px" />
        <span className="brand"><Brand /></span>
        <div className="scene">
          <h2>{slide.title}</h2>
          <p>{slide.description}</p>
          <div className="controls">
            <button type="button" aria-label="Previous chapter" onClick={() => setElapsed(slideAt(index - 1) * chapterLength)}><Icon name="left" /></button>
            <button type="button" aria-label={playing && !finished ? "Pause" : "Play"} onClick={() => {
              if (finished) setElapsed(0);
              setPlaying(finished || !playing);
            }}><Icon name={playing && !finished ? "pause" : "play"} /></button>
            <button type="button" aria-label="Next chapter" onClick={() => setElapsed(slideAt(index + 1) * chapterLength)}><Icon name="right" /></button>
            <progress aria-label="Story progress" max={duration} value={elapsed} />
          </div>
        </div>
      </div>
    </Dialog>
  );
}

export function Introduction() {
  const [open, setOpen] = useState(false);
  return (
    <section id="introducing" className="introduce wrap">
      <span>Introducing</span>
      <button type="button" className="introimage" aria-label="Play Kotish Biotech introduction" onClick={() => setOpen(true)}>
        <Image src={asset("lab")} width={1774} height={887} sizes="(max-width: 680px) 30vw, 22vw" alt="Scientist examining a sample" />
        <i><Icon name="play" /></i>
      </button>
      <span>Kotish</span>
      {open && <StoryDialog first={0} onClose={() => setOpen(false)} />}
    </section>
  );
}

export function Stories() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const touchStart = useRef<number>(0);
  const slide = slides[index];
  const change = (direction: number) => setIndex(current => slideAt(current + direction));

  return (
    <section className="stories">
      <div className="title">
        <Eyebrow>Inside Kotish</Eyebrow>
        <h2>The People Behind<br />Better Care</h2>
        <p>Meet the ideas behind our product range, quality checks and customer service.</p>
      </div>
      <div className="carousel" onTouchStart={event => { touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={event => {
          const distance = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(distance) > 55) change(distance < 0 ? 1 : -1);
        }}>
        <button type="button" className="side before" aria-label="Previous story" onClick={() => change(-1)}
          style={{ backgroundImage: `url(${asset(slides[slideAt(index - 1)].image)})` }}><Icon name="left" /></button>
        <button type="button" className={`watch ${index === 2 ? "green" : ""}`} onClick={() => setOpen(true)}>
          <Image src={asset(slide.image)} alt="" fill sizes="(max-width: 680px) 82vw, 61vw" />
          <span className="brand"><Brand /></span>
          <span className="caption">{slide.title}</span><span className="playme"><Icon name="play" /> Watch</span>
        </button>
        <button type="button" className="side after" aria-label="Next story" onClick={() => change(1)}
          style={{ backgroundImage: `url(${asset(slides[slideAt(index + 1)].image)})` }}><Icon name="right" /></button>
      </div>
      <div className="metrics">
        <div>Established in<strong>2018</strong></div>
        <div>Healthcare products<strong>{kotishCount}</strong></div>
        <div>Ayutics Derma products<strong>{dermaCount}</strong></div>
      </div>
      {open && <StoryDialog first={index} onClose={() => setOpen(false)} />}
    </section>
  );
}
