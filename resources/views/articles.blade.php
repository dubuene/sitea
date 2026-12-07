<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Articles - Midjourney Gallery</title>
    @vite(['resources/css/app.css', 'resources/js/app.ts'])
</head>
<body class="bg-[#0b0b0a] text-white">
    <!-- Navigation -->
    <nav class="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0b0b0a]/95 backdrop-blur-sm">
        <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
            <a href="{{ route('home') }}" class="text-lg font-semibold tracking-tight">
                Midjourney Gallery
            </a>

            <div class="flex items-center gap-6 sm:gap-8">
                <a href="{{ route('home') }}" class="text-sm text-white/70 transition hover:text-white">
                    Home
                </a>
                <a href="{{ route('articles') }}" class="text-sm text-white transition hover:text-white">
                    Articles
                </a>
                <a href="{{ route('home') }}#selected-frames" class="text-sm text-white/70 transition hover:text-white">
                    Gallery
                </a>
                <a href="https://midjourney.com" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#1b1b18] transition hover:bg-white/90">
                    Subscribe
                </a>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-screen overflow-hidden pt-20">
        <div class="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.3)_0%,rgba(0,0,0,0.6)_50%,rgba(0,0,0,0.9)_100%)]" />

        <div class="relative mx-auto flex h-screen max-w-6xl items-center px-6 sm:px-10 lg:px-14">
            <div class="max-w-2xl pt-20">
                <p class="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-white/85 uppercase backdrop-blur-sm">
                    <span class="h-1.5 w-1.5 rounded-full bg-[#FF4433]" />
                    Research & Articles
                </p>

                <h1 class="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                    Insights into Creative Technology
                </h1>

                <p class="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                    Explore in-depth research briefs, technical breakdowns, and creative insights about Midjourney and the evolving landscape of AI-powered image generation.
                </p>
            </div>
        </div>
    </section>

    <!-- Articles Section -->
    <section id="articles" class="bg-[#0b0b0a] px-6 py-20 sm:px-10 lg:px-14">
        <div class="mx-auto max-w-6xl">
            <div class="mb-12 border-b border-white/10 pb-8">
                <p class="text-[11px] font-medium tracking-[0.22em] text-white/40 uppercase">
                    Featured Articles
                </p>
                <h2 class="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Latest Research
                </h2>
            </div>

            <!-- Articles Grid -->
            <div class="grid gap-10 md:gap-12">
                <!-- Article Card 1 -->
                <article class="border-b border-white/10 pb-10 md:pb-12">
                    <div class="flex flex-col gap-6 md:flex-row md:gap-10">
                        <!-- Article Meta -->
                        <div class="flex-1">
                            <div class="flex items-center gap-2">
                                <span class="h-1.5 w-1.5 rounded-full bg-[#FF4433]" />
                                <p class="text-[11px] font-medium tracking-[0.18em] text-white/50 uppercase">
                                    Research Brief
                                </p>
                            </div>

                            <h3 class="mt-4 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                                <a href="#" class="transition hover:text-white/80">
                                    From Discord Bot to Full Creative Suite: How Midjourney Evolved (2024–2026)
                                </a>
                            </h3>

                            <p class="mt-4 text-sm text-white/60">
                                December 6, 2026 · 1 min read
                            </p>

                            <p class="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
                                Between 2024 and late 2026, Midjourney evolved from a Discord-based image generator into a standalone browser creative studio complete with organized folders, galleries, and persistent workspace controls.
                            </p>

                            <a href="#" class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white">
                                Read article
                                <svg class="h-3 w-3" viewBox="0 0 10 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7.70833 6.95834V2.79167H3.54167M2.5 8L7.5 3.00001" stroke="currentColor" stroke-linecap="square" />
                                </svg>
                            </a>
                        </div>

                        <!-- Article Image Placeholder -->
                        <div class="h-48 w-full rounded-xl border border-white/10 bg-white/5 md:w-80 md:flex-shrink-0" />
                    </div>
                </article>

                <!-- Article Card 2 (Placeholder) -->
                <article class="border-b border-white/10 pb-10 md:pb-12">
                    <div class="flex flex-col gap-6 md:flex-row md:gap-10">
                        <!-- Article Meta -->
                        <div class="flex-1">
                            <div class="flex items-center gap-2">
                                <span class="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                <p class="text-[11px] font-medium tracking-[0.18em] text-white/50 uppercase">
                                    Tutorial
                                </p>
                            </div>

                            <h3 class="mt-4 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                                <a href="#" class="transition hover:text-white/80">
                                    Advanced Prompt Engineering: Mastering Consistency and Style
                                </a>
                            </h3>

                            <p class="mt-4 text-sm text-white/60">
                                December 1, 2026 · 5 min read
                            </p>

                            <p class="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
                                Learn advanced techniques for crafting precise prompts that maintain visual consistency across multiple generations and unlock the full creative potential of Midjourney.
                            </p>

                            <a href="#" class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white">
                                Read article
                                <svg class="h-3 w-3" viewBox="0 0 10 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7.70833 6.95834V2.79167H3.54167M2.5 8L7.5 3.00001" stroke="currentColor" stroke-linecap="square" />
                                </svg>
                            </a>
                        </div>

                        <!-- Article Image Placeholder -->
                        <div class="h-48 w-full rounded-xl border border-white/10 bg-white/5 md:w-80 md:flex-shrink-0" />
                    </div>
                </article>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-white/10 bg-[#0b0b0a] px-6 py-12 sm:px-10 lg:px-14">
        <div class="mx-auto max-w-6xl">
            <div class="grid gap-8 sm:grid-cols-3 md:grid-cols-4">
                <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">
                        Product
                    </p>
                    <ul class="mt-4 space-y-2 text-sm text-white/60">
                        <li><a href="{{ route('home') }}#selected-frames" class="transition hover:text-white">Gallery</a></li>
                        <li><a href="{{ route('articles') }}" class="transition hover:text-white">Research</a></li>
                        <li><a href="{{ route('home') }}" class="transition hover:text-white">Updates</a></li>
                    </ul>
                </div>
                <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">
                        Resources
                    </p>
                    <ul class="mt-4 space-y-2 text-sm text-white/60">
                        <li><a href="https://midjourney.com" target="_blank" rel="noreferrer" class="transition hover:text-white">Midjourney</a></li>
                        <li><a href="#" class="transition hover:text-white">Documentation</a></li>
                        <li><a href="#" class="transition hover:text-white">Community</a></li>
                    </ul>
                </div>
                <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">
                        Connect
                    </p>
                    <ul class="mt-4 space-y-2 text-sm text-white/60">
                        <li><a href="#" class="transition hover:text-white">Twitter</a></li>
                        <li><a href="#" class="transition hover:text-white">Discord</a></li>
                        <li><a href="#" class="transition hover:text-white">Email</a></li>
                    </ul>
                </div>
            </div>

            <div class="mt-12 border-t border-white/10 pt-8">
                <p class="text-xs text-white/40">
                    © 2026 Midjourney Gallery. All rights reserved.
                </p>
            </div>
        </div>
    </footer>
</body>
</html>
