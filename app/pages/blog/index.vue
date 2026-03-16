<!-- pages/blog/index.vue -->
<template>
    <PublicLayout>
        <div class="bg-slate-50">
            <!-- HERO -->
            <section class="relative py-20 bg-gradient-to-br from-sky-500 via-emerald-500 to-emerald-700 text-white">
                <div class="max-w-7xl mx-auto px-6 text-center">
                    <h1 class="text-4xl md:text-5xl font-bold tracking-tight">
                        Travel Blog
                    </h1>
                    <p class="mt-4 max-w-2xl mx-auto text-white/90">
                        Stories, travel guides, food trips, and adventures around Albay and Bicol from Lakwatserong
                        Irigenyo.
                    </p>
                </div>
            </section>

            <!-- SEARCH -->
            <section class="py-10">
                <div class="max-w-7xl mx-auto px-6">
                    <div
                        class="bg-white rounded-2xl shadow-sm p-6 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

                        <div class="flex-1">
                            <input v-model="search" type="text" placeholder="Search blog posts..."
                                class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400" />
                        </div>

                        <div class="flex gap-3 flex-wrap">
                            <button v-for="c in categories" :key="c" @click="activeCategory = c" :class="[
                                'px-4 py-2 rounded-xl text-sm font-medium transition',
                                activeCategory === c
                                    ? 'bg-sky-500 text-white'
                                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            ]">
                                {{ c }}
                            </button>
                        </div>

                    </div>
                </div>
            </section>

            <!-- FEATURED POST -->
            <section v-if="featuredPost" class="pb-16">
                <div class="max-w-7xl mx-auto px-6">
                    <NuxtLink :to="`/blog`"
                        class="group block rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition">

                        <div class="grid md:grid-cols-2">

                            <div class="h-72 md:h-full overflow-hidden">
                                <img :src="featuredPost.image" :alt="featuredPost.title"
                                    class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                            </div>

                            <div class="p-8 flex flex-col justify-center">
                                <span class="text-xs font-semibold text-sky-600 uppercase">
                                    Featured Story
                                </span>

                                <h2 class="mt-3 text-2xl md:text-3xl font-bold text-slate-900">
                                    {{ featuredPost.title }}
                                </h2>

                                <p class="mt-4 text-slate-600">
                                    {{ featuredPost.excerpt }}
                                </p>

                                <span class="mt-6 inline-block text-sky-600 font-medium">
                                    Read Article →
                                </span>
                            </div>

                        </div>
                    </NuxtLink>
                </div>
            </section>

            <!-- BLOG GRID -->
            <section class="pb-20">
                <div class="max-w-7xl mx-auto px-6">

                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                        <article v-for="post in filteredPosts" :key="post.slug"
                            class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition">

                            <NuxtLink :to="`/blog`">

                                <div class="h-52 overflow-hidden">
                                    <img :src="post.image" :alt="post.title"
                                        class="w-full h-full object-cover hover:scale-105 transition duration-500" />
                                </div>

                                <div class="p-6">

                                    <span class="text-xs text-sky-600 font-semibold">
                                        {{ post.category }}
                                    </span>

                                    <h3 class="mt-2 text-lg font-semibold text-slate-900">
                                        {{ post.title }}
                                    </h3>

                                    <p class="mt-3 text-sm text-slate-600">
                                        {{ post.excerpt }}
                                    </p>

                                    <span class="inline-block mt-4 text-sky-600 text-sm font-medium">
                                        Read More →
                                    </span>

                                </div>

                            </NuxtLink>

                        </article>

                    </div>

                    <!-- EMPTY -->
                    <div v-if="filteredPosts.length === 0" class="text-center text-slate-500 py-20">
                        No blog posts found.
                    </div>

                </div>
            </section>
        </div>
    </PublicLayout>
</template>

<script setup lang="ts">
import { ref, computed } from "vue"
import PublicLayout from "~/layouts/PublicLayout.vue"

interface BlogPost {
    title: string
    slug: string
    category: string
    excerpt: string
    image: string
    featured?: boolean
}

const search = ref("")
const activeCategory = ref("All")

const categories = [
    "All",
    "Travel Guide",
    "Adventure",
    "Food Trip",
    "Local Culture"
]

const posts: BlogPost[] = [
    {
        title: "Sunrise at Mayon Volcano",
        slug: "sunrise-mayon-volcano",
        category: "Adventure",
        excerpt: "Witness the breathtaking sunrise view of Mayon Volcano and discover the best viewpoints in Bicol.",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
        featured: true
    },
    {
        title: "Exploring the Historic Cagsawa Ruins",
        slug: "cagsawa-ruins-history",
        category: "Travel Guide",
        excerpt: "Learn about the tragic history and cultural significance of the famous Cagsawa Ruins.",
        image: "https://www.rvasia.org/sites/default/files/2024-01/cagsawaruins.jpg"
    },
    {
        title: "Food Trip in Daraga",
        slug: "daraga-food-trip",
        category: "Food Trip",
        excerpt: "A culinary journey through Daraga featuring authentic Bicolano dishes and local restaurants.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
    },
    {
        title: "Hiking the Beautiful Quitinday Hills",
        slug: "quitinday-hills-hiking",
        category: "Adventure",
        excerpt: "A relaxing hiking experience across the rolling green hills of Camalig.",
        image: "https://images.unsplash.com/photo-1609139003551-ee40f5f73ec0?auto=format&fit=crop&w=900&q=80"
    },
    {
        title: "Local Culture and Festivals of Bicol",
        slug: "Bicol-festivals-culture",
        category: "Local Culture",
        excerpt: "Discover the vibrant festivals and traditions celebrated across Albay.",
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=900&q=80"
    }
]

const featuredPost = posts.find(p => p.featured)

const filteredPosts = computed(() => {
    return posts.filter((p) => {
        const matchesCategory =
            activeCategory.value === "All" ||
            p.category === activeCategory.value

        const matchesSearch =
            p.title.toLowerCase().includes(search.value.toLowerCase())

        return matchesCategory && matchesSearch && !p.featured
    })
})
</script>