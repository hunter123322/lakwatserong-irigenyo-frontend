<!-- layouts/PublicLayout.vue -->
<template>
    <div class="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <!-- Header -->
        <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100" role="banner">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between h-16">
                    <!-- Logo -->
                    <NuxtLink to="/" class="flex items-center gap-3">
                        <div class="flex items-center gap-2 font-semibold text-lg sm:text-xl text-emerald-600">
                            <!-- small volcano emblem -->
                            <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true">
                                <path d="M2 20h20L12 4 2 20z" stroke="currentColor" stroke-width="1.2"
                                    stroke-linejoin="round" stroke-linecap="round" />
                                <path d="M9 14h6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
                            </svg>
                            <span class="flex">Lakwatserong Irigenyo</span>
                        </div>
                        <span class="text-sm text-slate-600 hidden sm:inline">Travel & Guides</span>
                    </NuxtLink>

                    <!-- Desktop nav -->
                    <nav class="hidden md:flex md:items-center md:gap-6" aria-label="Primary">
                        <NuxtLink v-for="item in navItems" :key="item.href" :to="item.href"
                            class="text-sm font-medium text-slate-700 hover:text-emerald-600">
                            {{ item.label }}
                        </NuxtLink>
                    </nav>

                    <!-- Mobile actions -->
                    <div class="flex items-center md:hidden">
                        <button @click="mobileOpen = !mobileOpen" :aria-expanded="mobileOpen"
                            aria-controls="mobile-menu"
                            class="inline-flex items-center justify-center p-2 rounded-md text-slate-700 hover:text-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-300">
                            <span class="sr-only">Open main menu</span>
                            <svg v-if="!mobileOpen" class="w-6 h-6" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                            <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Mobile menu -->
            <transition name="fade">
                <div v-if="mobileOpen" id="mobile-menu" class="md:hidden" @keydown.escape.window="mobileOpen = false">
                    <div class="pt-2 pb-6 space-y-1 px-4">
                        <NuxtLink v-for="item in navItems" :key="item.href + '-mobile'" :to="item.href"
                            @click="mobileOpen = false"
                            class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100">
                            {{ item.label }}
                        </NuxtLink>
                    </div>
                </div>
            </transition>
        </header>

        <!-- Main -->
        <main class="flex-1">
            <div>
                <slot />
            </div>
        </main>

        <!-- Footer -->
        <footer class="bg-slate-900 text-slate-200">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <!-- Brand / about -->
                    <div>
                        <NuxtLink to="/" class="flex items-center gap-3">
                            <svg class="w-8 h-8 text-amber-400" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M2 20h20L12 4 2 20z" stroke="currentColor" stroke-width="1.2"
                                    stroke-linejoin="round" />
                            </svg>
                            <div>
                                <h3 class="text-lg font-semibold text-white">Explore Bicol</h3>
                                <p class="text-sm text-slate-300 mt-1">
                                    Nature-forward travel guides, tips, and local stories from Bicol — beaches, volcano
                                    trails, and food spots.
                                </p>
                            </div>
                        </NuxtLink>

                        <!-- Socials -->
                        <div class="flex items-center gap-3 mt-4">
                            <a aria-label="Instagram" href="#" class="hover:text-amber-300">
                                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path
                                        d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zM12 8.6a3.4 3.4 0 100 6.8 3.4 3.4 0 000-6.8zM18.2 6.1a.9.9 0 100 1.8.9.9 0 000-1.8z" />
                                </svg>
                            </a>
                            <a aria-label="Facebook" href="#" class="hover:text-amber-300">
                                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path
                                        d="M22 12.1C22 6.6 17.5 2 12 2S2 6.6 2 12.1c0 5 3.7 9.1 8.5 9.9v-7h-2.6v-2.9H10.5V9.1c0-2.6 1.5-4 3.8-4 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.1 0-1.5.7-1.5 1.4v1.7h2.6l-.4 2.9h-2.2v7C18.3 21.2 22 17.1 22 12.1z" />
                                </svg>
                            </a>
                            <a aria-label="Twitter" href="#" class="hover:text-amber-300">
                                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path
                                        d="M22 5.8c-.6.3-1.2.4-1.9.5.7-.4 1.2-1.1 1.5-1.9-.7.4-1.5.7-2.3.9A3.9 3.9 0 0016.1 4c-2.1 0-3.8 1.8-3.8 3.9 0 .3 0 .6.1.9A11 11 0 013 5.2a3.9 3.9 0 001.2 5.2c-.5 0-1-.2-1.4-.4v.1c0 1.9 1.3 3.6 3 4-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.2 1.4 2.1 2.6 2.1A7.8 7.8 0 012 19.5a11 11 0 006 1.8c7.2 0 11.1-6 11.1-11.1v-.5c.8-.6 1.4-1.3 1.8-2.2-.7.3-1.5.5-2.3.6z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <!-- Footer links columns -->
                    <div>
                        <h4 class="text-sm font-semibold text-white mb-3">Explore</h4>
                        <ul class="space-y-2 text-sm">
                            <li v-for="c in places" :key="c.name">
                                <NuxtLink :to="c.href" class="hover:underline text-slate-300">
                                    {{ c.name }}
                                </NuxtLink>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 class="text-sm font-semibold text-white mb-3">Popular Destinations</h4>
                        <ul class="space-y-2 text-sm">
                            <li v-for="p in pois" :key="p.name">
                                <NuxtLink :to="p.href" class="hover:underline text-slate-300">
                                    {{ p.name }}
                                </NuxtLink>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 class="text-sm font-semibold text-white mb-3">Quick Links</h4>
                        <ul class="grid grid-cols-2 gap-2 text-sm">
                            <li v-for="q in quickLinks" :key="q.href">
                                <NuxtLink :to="q.href" class="hover:underline text-slate-300">
                                    {{ q.label }}
                                </NuxtLink>
                            </li>
                        </ul>

                        <!-- Newsletter placeholder -->
                        <div class="mt-4">
                            <form @submit.prevent class="flex gap-2">
                                <label for="email" class="sr-only">Email address</label>
                                <input id="email" type="email" placeholder="Your email"
                                    class="flex-1 px-3 py-2 rounded-md bg-slate-800 placeholder:text-slate-400 text-slate-100 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                <button type="submit"
                                    class="px-4 py-2 rounded-md bg-amber-500 text-slate-900 font-semibold hover:bg-amber-400">
                                    Subscribe
                                </button>
                            </form>
                            <p class="text-xs text-slate-400 mt-2">Newsletter coming soon — placeholder.</p>
                        </div>
                    </div>
                </div>

                <div class="border-t border-slate-800 mt-8 pt-6 text-center text-sm text-slate-400">
                    &copy; <span>{{ new Date().getFullYear() }}</span> Explore Bicol. All rights reserved.
                </div>
            </div>
        </footer>
    </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from '#imports' // Nuxt auto-import

const mobileOpen = ref(false)

const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Places', href: '/places' },
    { label: 'Food', href: '/food' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
]

// Footer lists (visible text only; routing slugs are examples)
const places = [
    { name: 'Legazpi City', href: '/places' },
    { name: 'Daraga', href: '/places' },
    { name: 'Camalig', href: '/places' }
]

const pois = [
    { name: 'Mayon Volcano', href: '/places' },
    { name: 'Cagsawa Ruins', href: '/places' },
    { name: 'Daraga Church', href: '/places' }
]

const quickLinks = navItems.map((i) => ({ label: i.label, href: i.href }))

// Accessibility: close mobile menu on route change
const route = useRoute()
watch(
    () => route.path,
    () => {
        mobileOpen.value = false
    }
)
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>