import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import heroImage from '../assets/hero.jpg';

const cardImages = [
    '/image/landing/midj-ai-image-65.png',
    '/image/landing/midj-ai-image-70.png',
    '/image/landing/midj-ai-image-78.png',
    '/image/landing/midj-ai-image-79.png',
    '/image/landing/midj-ai-image-104.png',
    '/image/landing/midj-ai-image-110.png',
    '/image/landing/midj-ai-image-111.png',
    '/image/landing/midj-ai-image-118.png',
];

const CARD_COUNT = 3;

const sixImages = [
    '/image/sixximages/01.png',
    '/image/sixximages/02.png',
    '/image/sixximages/03.png',
    '/image/sixximages/04.png',
    '/image/sixximages/05.png',
    '/image/sixximages/06.png',
];

const inlineCode =
    'rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[0.85em] text-white/85';

export default function Welcome() {
    const [rotation, setRotation] = useState(0);
    const [sixRotation, setSixRotation] = useState(0);

    useEffect(() => {
        const interval = window.setInterval(() => {
            setRotation((value) => value + 1);
            setSixRotation((value) => value + 1);
        }, 15_000);

        return () => window.clearInterval(interval);
    }, []);

    return (
        <>
            <Head title="Midjourney Gallery" />
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0b0b0a]/95 backdrop-blur-sm">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
                    <a href="/" className="text-lg font-semibold tracking-tight">
                        Midjourney Gallery
                    </a>

                    <div className="flex items-center gap-6 sm:gap-8">
                        <a href="/" className="text-sm text-white/70 transition hover:text-white">
                            Home
                        </a>
                        <a href="/articles" className="text-sm text-white/70 transition hover:text-white">
                            Articles
                        </a>
                        <a href="#selected-frames" className="text-sm text-white/70 transition hover:text-white">
                            Gallery
                        </a>
                        <a href="https://midjourney.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#1b1b18] transition hover:bg-white/90">
                         Join MidJourney
                        </a>
                    </div>
                </div>
            </nav>

            <div className="relative min-h-screen overflow-hidden bg-[#0b0b0a] text-white">
                <img
                    src={heroImage}
                    alt=""
                    aria-hidden="true"
                    fetchPriority="high"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.55)_35%,rgba(0,0,0,0.2)_65%,rgba(0,0,0,0.25)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.25)_45%,transparent_70%)]" />

                <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-end px-6 pt-32 pb-12 sm:px-10 lg:px-14 lg:pb-20">
                    <div className="max-w-2xl">
                        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-white/85 uppercase backdrop-blur-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4433]" />
                            Laravel 13
                        </p>

                        <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                            Welcome to my 
                            <br />
                            MidJourney Gallery 
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                            Since discovering Midjourney in its early days, watching it evolve from rough experimental renders to rich, coherent imagery has been remarkable. As an early adopter, seeing how closely the model reads and interprets your prompts makes every generation feel deeply responsive. Getting that exact visual result out of an idea is consistently satisfying.
                        </p>

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <a
                                href="https://midjourney.com"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#1b1b18] transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                Subscribe to MidJourney
                                <ArrowIcon />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <section
                id="recent-work"
                aria-label="Recent work"
                className="bg-[#0b0b0a] px-6 pt-14 pb-20 sm:px-10 lg:px-14"
            >
                <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3 sm:gap-5">
                    {Array.from({ length: CARD_COUNT }, (_, slot) => {
                        const activeIndex = (rotation + slot) % cardImages.length;

                        return (
                            <article
                                key={slot}
                                className="group relative aspect-4/5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]"
                            >
                                <ImageStack
                                    images={cardImages}
                                    activeIndex={activeIndex}
                                />
                                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.1)_35%,transparent_60%)]" />
                                <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-[10px] font-medium tracking-[0.22em] text-white/85 uppercase backdrop-blur-sm">
                                    {String(slot + 1).padStart(2, '0')}
                                </span>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section
                id="journal"
                aria-labelledby="journal-heading"
                className="bg-[#0b0b0a] px-6 pb-20 sm:px-10 lg:px-14"
            >
                <div className="mx-auto max-w-4xl border-t border-white/10 pt-14">
                    {/* Category Badge */}
                    <div className="flex items-center gap-2">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF4433]" />
                        <p className="text-[11px] font-medium tracking-[0.18em] text-white/50 uppercase">
                            Research Brief
                        </p>
                    </div>

                    {/* Article Title */}
                    <h2
                        id="journal-heading"
                        className="mt-6 text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl"
                    >
                        From Discord Bot to Full Creative Suite: How Midjourney
                        Evolved (2024–2026)
                    </h2>

                    {/* Metadata */}
                    <div className="mt-6 flex items-center gap-4 text-sm text-white/60">
                        <span>December 6, 2026</span>
                        <span className="text-white/30">·</span>
                        <span>1 min read</span>
                    </div>

                    {/* Article Intro Paragraph */}
                    <article className="mt-10">
                        <p className="max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
                            Between 2024 and late 2026, Midjourney evolved from a
                            Discord-based image generator into a standalone browser creative
                            studio at <code className={inlineCode}>midjourney.com</code>,
                            complete with organized folders, galleries, and persistent
                            workspace controls. A rewritten V8 architecture (spanning V8.1
                            and current default V8.2, alongside Niji 8) accelerated standard
                            rendering 4–5×, unlocked native 2K High Definition (
                            <code className={inlineCode}>--hd</code>) output without separate
                            upscaling, and sharpened anatomical and text accuracy. New
                            production workflows—including a unified Edit Model for external
                            uploads and inpainting, reusable Moodboards, refined
                            Personalization profiles, and 5- to 21-second image-to-video
                            generation—transformed Midjourney into a fast, end-to-end
                            visual production tool.
                        </p>
                    </article>

                    {/* Executive Summary */}
                    <article className="mt-16">
                        <p className="text-[11px] font-medium tracking-[0.22em] text-white/40 uppercase">
                            Key Specs
                        </p>

                        <dl className="mt-8 grid gap-8 sm:grid-cols-3">
                            <div className="border-l border-white/10 pl-6">
                                <dt className="text-[11px] font-medium tracking-[0.18em] text-white/45 uppercase">
                                    Platform
                                </dt>
                                <dd className="mt-3 text-sm leading-relaxed text-white/70">
                                    Transitioned from a Discord-dependent bot into a standalone,
                                    browser-based creative studio at{' '}
                                    <code className={inlineCode}>midjourney.com</code> featuring
                                    centralized project folders, galleries, and persistent prompt
                                    controls.
                                </dd>
                            </div>

                            <div className="border-l border-white/10 pl-6">
                                <dt className="text-[11px] font-medium tracking-[0.18em] text-white/45 uppercase">
                                    Models
                                </dt>
                                <dd className="mt-3 text-sm leading-relaxed text-white/70">
                                    Progressed from V6.1 through V8.2 (the current default) and
                                    Niji 8. A rewritten V8 architecture accelerated rendering
                                    4–5×, introduced native 2K High Definition (
                                    <code className={inlineCode}>--hd</code>) output without
                                    separate upscaling, and improved anatomical and typographical
                                    precision.
                                </dd>
                            </div>

                            <div className="border-l border-white/10 pl-6">
                                <dt className="text-[11px] font-medium tracking-[0.18em] text-white/45 uppercase">
                                    Workflow tools
                                </dt>
                                <dd className="mt-3 text-sm leading-relaxed text-white/70">
                                    Consolidated editing into a unified Edit Model supporting
                                    external image uploads, inpainting/outpainting, and up to four
                                    image references, alongside reusable Moodboards and 5- to
                                    21-second image-to-video generation.
                                </dd>
                            </div>
                        </dl>
                    </article>
                </div>
            </section>

            <section
                id="selected-frames"
                aria-label="Selected frames"
                className="bg-[#0b0b0a] px-6 pb-24 sm:px-10 lg:px-14"
            >
                <div className="mx-auto max-w-6xl">
                    <div className="mb-6 flex items-baseline justify-between">
                        <h2 className="text-[11px] font-medium tracking-[0.22em] text-white/40 uppercase">
                            Selected frames
                        </h2>
                        <span className="text-[11px] tracking-[0.22em] text-white/25">
                            06
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
                        {sixImages.map((_, slot) => {
                            const activeIndex = (sixRotation + slot) % sixImages.length;

                            return (
                                <article
                                    key={slot}
                                    className="group relative aspect-4/3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
                                >
                                    <ImageStack
                                        images={sixImages}
                                        activeIndex={activeIndex}
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.35)_0%,transparent_45%)]" />
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
}

function ImageStack({
    images,
    activeIndex,
}: {
    images: string[];
    activeIndex: number;
}) {
    return (
        <>
            {images.map((src, index) => (
                <img
                    key={src}
                    src={src}
                    alt=""
                    aria-hidden="true"
                    loading={index === activeIndex ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-1000 ease-out ${
                        index === activeIndex ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                    }`}
                />
            ))}
        </>
    );
}

function ArrowIcon({ className = 'h-3 w-3' }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 10 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M7.70833 6.95834V2.79167H3.54167M2.5 8L7.5 3.00001"
                stroke="currentColor"
                strokeLinecap="square"
            />
        </svg>
    );
}
