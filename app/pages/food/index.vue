<!-- pages/food/index.vue -->
<template>
    <PublicLayout>
        <div class="bg-slate-50">

            <!-- HERO -->
            <section class="relative py-20 bg-gradient-to-br from-amber-500 via-amber-400 to-emerald-500 text-white">
                <div class="max-w-7xl mx-auto px-6 text-center">
                    <h1 class="text-4xl md:text-5xl font-bold tracking-tight">
                        Food in Bicol
                    </h1>
                    <p class="mt-4 max-w-2xl mx-auto text-white/90">
                        Discover authentic Bicolano dishes, street food, local restaurants, and must-try culinary spots
                        around Bicol.
                    </p>
                </div>
            </section>

            <!-- SEARCH + FILTER -->
            <section class="py-10">
                <div class="max-w-7xl mx-auto px-6">
                    <div
                        class="bg-white rounded-2xl shadow-sm p-6 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

                        <!-- Search -->
                        <div class="flex-1">
                            <input v-model="search" type="text" placeholder="Search food or restaurants..."
                                class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400" />
                        </div>

                        <!-- Category filter -->
                        <div class="flex gap-3 flex-wrap">
                            <button v-for="c in categories" :key="c" @click="activeCategory = c" :class="[
                                'px-4 py-2 rounded-xl text-sm font-medium transition',
                                activeCategory === c
                                    ? 'bg-amber-500 text-white'
                                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            ]">
                                {{ c }}
                            </button>
                        </div>

                    </div>
                </div>
            </section>

            <!-- FOOD GRID -->
            <section class="pb-20">
                <div class="max-w-7xl mx-auto px-6">

                    <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                        <NuxtLink v-for="food in filteredFoods" :key="food.slug" :to="`/food`"
                            class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition">

                            <!-- Image -->
                            <div class="relative h-56 overflow-hidden">
                                <img :src="food.image" :alt="food.name"
                                    class="w-full h-full object-cover group-hover:scale-110 transition duration-500" />

                                <div
                                    class="absolute top-3 left-3 bg-amber-500 text-white text-xs px-3 py-1 rounded-full">
                                    {{ food.category }}
                                </div>
                            </div>

                            <!-- Text -->
                            <div class="p-5">
                                <h3 class="text-lg font-semibold text-slate-900">
                                    {{ food.name }}
                                </h3>

                                <p class="text-sm text-slate-600 mt-2">
                                    {{ food.description }}
                                </p>

                                <span class="inline-block mt-3 text-amber-600 text-sm font-medium">
                                    View Food →
                                </span>
                            </div>

                        </NuxtLink>

                    </div>

                    <!-- EMPTY -->
                    <div v-if="filteredFoods.length === 0" class="text-center text-slate-500 py-20">
                        No food results found.
                    </div>

                </div>
            </section>
        </div>
    </PublicLayout>
</template>

<script setup lang="ts">
import PublicLayout from "~/layouts/PublicLayout.vue"

import { ref, computed } from "vue"

interface Food {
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
    "Bicolano Dish",
    "Street Food",
    "Restaurant",
    "Cafe",
    "Dessert"
]

const foods: Food[] = [
    {
        name: "Bicol Express",
        slug: "bicol-express",
        category: "Bicolano Dish",
        description: "A famous spicy Bicolano dish made with pork, coconut milk, and chili peppers.",
        image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=900&q=80"
    },
    {
        name: "Laing",
        slug: "laing",
        category: "Bicolano Dish",
        description: "Taro leaves cooked in rich coconut milk with chili and shrimp paste.",
        image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=900&q=80"
    },
    {
        name: "Sili Ice Cream",
        slug: "sili-ice-cream",
        category: "Dessert",
        description: "A unique spicy ice cream made with the famous Bicol chili.",
        image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=900&q=80"
    },
    {
        name: "1st Colonial Grill",
        slug: "1st-colonial-grill",
        category: "Restaurant",
        description: "A well-known restaurant famous for authentic Bicolano dishes.",
        image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80"
    },
    {
        name: "Biggs Diner",
        slug: "biggs-diner",
        category: "Restaurant",
        description: "Popular retro-style diner serving Filipino and American comfort food.",
        image: "https://images.unsplash.com/photo-1555992336-03a23c7b20ee?auto=format&fit=crop&w=900&q=80"
    },
    {
        name: "Legazpi Street Food",
        slug: "legazpi-street-food",
        category: "Street Food",
        description: "Affordable street snacks like kwek-kwek, barbecue, and fish balls.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80"
    }
]

const filteredFoods = computed(() => {
    return foods.filter((f) => {
        const matchesCategory =
            activeCategory.value === "All" ||
            f.category === activeCategory.value

        const matchesSearch =
            f.name.toLowerCase().includes(search.value.toLowerCase())

        return matchesCategory && matchesSearch
    })
})
</script>