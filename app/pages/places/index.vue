<!-- pages/places/index.vue -->
<template>
    <PublicLayout>
        <div class="bg-slate-50">

            <!-- PAGE HERO -->
            <section class="relative py-20 bg-gradient-to-br from-emerald-600 via-emerald-500 to-sky-500 text-white">
                <div class="max-w-7xl mx-auto px-6 text-center">
                    <h1 class="text-4xl md:text-5xl font-bold tracking-tight">
                        Explore Places in Bicol
                    </h1>
                    <p class="mt-4 max-w-2xl mx-auto text-white/90">
                        Discover volcano landscapes, historic landmarks, scenic hills, beaches, and hidden destinations
                        across Albay and nearby Bicol areas.
                    </p>
                </div>
            </section>

            <!-- SEARCH / FILTER -->
            <section class="py-10">
                <div class="max-w-7xl mx-auto px-6">
                    <div
                        class="bg-white rounded-2xl shadow-sm p-6 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

                        <div class="flex-1">
                            <input v-model="search" type="text" placeholder="Search destinations..."
                                class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                        </div>

                        <div class="flex gap-3">
                            <button v-for="c in categories" :key="c" @click="activeCategory = c" :class="[
                                'px-4 py-2 rounded-xl text-sm font-medium transition',
                                activeCategory === c
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            ]">
                                {{ c }}
                            </button>
                        </div>

                    </div>
                </div>
            </section>

            <!-- DESTINATIONS GRID -->
            <section class="pb-20">
                <div class="max-w-7xl mx-auto px-6">

                    <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        <!-- Must nuxtLink -->
                        <div v-for="place in filteredPlaces" :key="place.slug"
                            class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition">

                            <div class="relative h-56 overflow-hidden">
                                <img :src="place.image" :alt="place.name"
                                    class="w-full h-full object-cover group-hover:scale-110 transition duration-500" />

                                <div
                                    class="absolute top-3 left-3 bg-emerald-500 text-white text-xs px-3 py-1 rounded-full">
                                    {{ place.category }}
                                </div>
                            </div>

                            <div class="p-5">
                                <h3 class="text-lg font-semibold text-slate-900">
                                    {{ place.name }}
                                </h3>

                                <p class="text-sm text-slate-600 mt-2">
                                    {{ place.description }}
                                </p>

                                <span class="inline-block mt-3 text-emerald-600 text-sm font-medium">
                                    Explore →
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- EMPTY -->
                    <div v-if="filteredPlaces.length === 0" class="text-center text-slate-500 py-20">
                        No destinations found.
                    </div>

                </div>
            </section>

        </div>
    </PublicLayout>
</template>

<script setup lang="ts">
import { computed, ref } from "vue"
import PublicLayout from "~/layouts/PublicLayout.vue"

interface Place {
    name: string
    slug: string
    category: string
    description: string
    image: string
}

const search = ref("")
const activeCategory = ref("All")

const categories = [
    "All",
    "Volcano",
    "Historical",
    "Nature",
    "Hills",
    "Beach"
]

const places: Place[] = [
    {
        name: "Mayon Volcano",
        slug: "mayon-volcano",
        category: "Volcano",
        description: "The iconic perfect cone volcano and symbol of Bicol.",
        image: "https://upload.wikimedia.org/wikipedia/commons/e/e1/Mayon_Volcano_as_of_March_2020.jpg"
    },
    {
        name: "Cagsawa Ruins",
        slug: "cagsawa-ruins",
        category: "Historical",
        description: "Historic church ruins with a dramatic Mayon Volcano backdrop.",
        image: "https://www.rvasia.org/sites/default/files/2024-01/cagsawaruins.jpg"
    },
    {
        name: "Daraga Church",
        slug: "daraga-church",
        category: "Historical",
        description: "A hilltop baroque church offering panoramic views of Mayon.",
        image: "https://weblinks.nationalmuseum.gov.ph/wp-content/uploads/2022/09/01105913/01-Daraga-Church-Main-facade-1-1024x768.jpeg"
    },
    {
        name: "Quitinday Hills",
        slug: "quitinday-hills",
        category: "Hills",
        description: "Rolling green hills resembling Bohol's Chocolate Hills.",
        image: "https://images.unsplash.com/photo-1609139003551-ee40f5f73ec0?auto=format&fit=crop&w=900&q=80"
    },
    {
        name: "Vera Falls",
        slug: "vera-falls",
        category: "Nature",
        description: "A scenic waterfall hidden within the forests of Malinao.",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80"
    },
    {
        name: "Misibis Bay",
        slug: "misibis-bay",
        category: "Beach",
        description: "Luxury beach destination with white sand and clear waters.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
    }
]

const filteredPlaces = computed(() => {
    return places.filter((p) => {
        const matchesCategory =
            activeCategory.value === "All" ||
            p.category === activeCategory.value

        const matchesSearch =
            p.name.toLowerCase().includes(search.value.toLowerCase())

        return matchesCategory && matchesSearch
    })
})

</script>