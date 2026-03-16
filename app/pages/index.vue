<!-- pages/index.vue -->
<template>
    <PublicLayout>
        <div class="bg-slate-50">

            <!-- HERO -->
            <section
                class="relative h-[85vh] md:h-[95vh] flex items-center justify-center text-center text-white overflow-hidden ">
                <!-- Background -->
                <div class="hidden lg:flex absolute inset-0 bg-cover bg-center" style="background-image:url('/img/hero.png')">
                </div>
                <div class="flex lg:hidden absolute inset-0 bg-cover bg-center" style="background-image:url('/img/hero2.png')">
                </div>

                <!-- Gradient -->
                <div class="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>

                <!-- Hero Content -->
                <div class="relative z-10 px-6 flex flex-col justify-center items-center animate-fadeIn bg-black/50 w-full h-full">
                    <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
                        Lakwatserong Irigenyo
                    </h1>

                    <p class="mt-4 text-lg sm:text-xl text-slate-200 max-w-2xl">
                        Exploring the beauty of Albay and Bicol — one adventure at a time.
                    </p>

                    <p class="mt-3 text-sm sm:text-base text-slate-300 max-w-xl">
                        Travel stories, hidden gems, food trips, and local adventures from a
                        Bicolano traveler.
                    </p>

                    <div class="flex flex-wrap gap-4 mt-8">
                        <NuxtLink to="/places"
                            class="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold shadow-lg">
                            Explore Destinations
                        </NuxtLink>

                        <NuxtLink to="/blog"
                            class="px-6 py-3 rounded-xl bg-white/20 backdrop-blur hover:bg-white/30 text-white font-semibold border border-white/30">
                            Read the Blog
                        </NuxtLink>
                    </div>
                </div>
            </section>

            <!-- FEATURED DESTINATIONS -->
            <section class="py-16 max-w-7xl mx-auto px-6">
                <div class="text-center mb-12">
                    <h2 class="text-3xl font-bold text-slate-900">
                        Featured Destinations
                    </h2>
                    <p class="text-slate-600 mt-2">
                        Explore iconic spots around Albay and nearby Bicol destinations.
                    </p>
                </div>

                <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <!-- Must NuxtLink -->
                    <div v-for="place in destinations" :key="place.slug"
                        class="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl bg-white transition">
                        <div class="relative h-56 overflow-hidden">
                            <img :src="place.image" :alt="place.name"
                                class="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                        </div>

                        <div class="p-5">
                            <h3 class="text-lg font-semibold text-slate-900">
                                {{ place.name }}
                            </h3>
                            <p class="text-sm text-slate-600 mt-2">
                                {{ place.description }}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- LATEST BLOG POSTS -->
            <section class="py-16 bg-white">
                <div class="max-w-7xl mx-auto px-6">

                    <div class="flex items-center justify-between mb-10">
                        <h2 class="text-3xl font-bold text-slate-900">Latest Blog Posts</h2>
                        <NuxtLink to="/blog" class="text-emerald-600 font-medium hover:underline">
                            View All
                        </NuxtLink>
                    </div>

                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <article v-for="post in posts" :key="post.slug"
                            class="bg-slate-50 rounded-2xl overflow-hidden hover:shadow-lg transition">
                            <div class="h-52 overflow-hidden">
                                <img :src="post.image" :alt="post.title"
                                    class="w-full h-full object-cover hover:scale-105 transition duration-500" />
                            </div>

                            <div class="p-6">
                                <h3 class="font-semibold text-lg text-slate-900">
                                    {{ post.title }}
                                </h3>

                                <p class="text-sm text-slate-600 mt-3">
                                    {{ post.excerpt }}
                                </p>

                                <NuxtLink :to="`/blog`"
                                    class="inline-block mt-4 text-emerald-600 font-medium hover:underline">
                                    Read More →
                                </NuxtLink>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            <!-- ABOUT BLOGGER -->
            <section class="py-20 max-w-7xl mx-auto px-6">
                <div class="grid md:grid-cols-2 gap-12 items-center bg-white rounded-3xl shadow-lg p-8 md:p-12">
                    <!-- Image -->
                    <div class="overflow-hidden rounded-2xl">
                        <img src="https://scontent.fmnl13-2.fna.fbcdn.net/v/t39.30808-6/472757049_1142050777275110_62207673297942828_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=2a1932&_nc_eui2=AeFftIEL3xuyBt9mpGx8bDOAP967z-2wc_o_3rvP7bBz-gIU_xLXqOXXBM1sDbTeGhQTyV6pTUAPsyusQX6XAFz3&_nc_ohc=kVeThVCR36QQ7kNvwGwl6ge&_nc_oc=Adnla-0oix-f8V9cdPketVF30JJ2GIihfsxEdjbNSiop-ojtw0kaoWLdEeiP6O1BzJQ&_nc_zt=23&_nc_ht=scontent.fmnl13-2.fna&_nc_gid=cnko5obYefYv4GpOCzksrQ&_nc_ss=8&oh=00_AfzsboKnKEpVm16LIZRH-KeQfvBws0c1B7dw5IAi4c31iA&oe=69BDCAAF"
                            alt="Travel Blogger" class="w-full h-full object-cover" />
                    </div>

                    <!-- Text -->
                    <div>
                        <h2 class="text-3xl font-bold text-slate-900 mb-4">
                            Meet the Blogger
                        </h2>

                        <h3 class="text-xl font-semibold text-emerald-600">
                            Lakwatserong Irigenyo
                        </h3>

                        <p class="text-sm text-slate-500 mt-1">
                            Daraga, Albay
                        </p>

                        <p class="mt-4 text-slate-700 leading-relaxed">
                            A Bicolano travel enthusiast documenting the beauty of Bicol, its
                            culture, food, and hidden travel spots. From scenic volcano views
                            to coastal adventures and local food trips, this blog shares the
                            authentic experiences of traveling around Bicol.
                        </p>

                        <NuxtLink to="/about"
                            class="inline-block mt-6 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-semibold">
                            Learn More
                        </NuxtLink>
                    </div>
                </div>
            </section>

        </div>
    </PublicLayout>
</template>

<script setup lang="ts">
import PublicLayout from '~/layouts/PublicLayout.vue'

interface Destination {
    name: string
    slug: string
    description: string
    image: string
}

interface Post {
    title: string
    slug: string
    excerpt: string
    image: string
}

const destinations: Destination[] = [
    {
        name: "Mayon Volcano",
        slug: "mayon-volcano",
        description: "The iconic perfect cone volcano and the pride of Bicol.",
        image:
            "https://upload.wikimedia.org/wikipedia/commons/e/e1/Mayon_Volcano_as_of_March_2020.jpg"
    },
    {
        name: "Cagsawa Ruins",
        slug: "cagsawa-ruins",
        description: "Historic church ruins with the majestic Mayon backdrop.",
        image:
            "https://www.rvasia.org/sites/default/files/2024-01/cagsawaruins.jpg"
    },
    {
        name: "Daraga Church",
        slug: "daraga-church",
        description: "A beautiful hilltop church overlooking Mayon Volcano.",
        image:
            "https://weblinks.nationalmuseum.gov.ph/wp-content/uploads/2022/09/01105913/01-Daraga-Church-Main-facade-1-1024x768.jpeg"
    },
    {
        name: "Quitinday Hills",
        slug: "quitinday-hills",
        description: "Rolling green hills often compared to the Chocolate Hills.",
        image:
            "https://files01.pna.gov.ph/category-list/2022/09/22/camalig.jpg"
    }
]

const posts: Post[] = [
    {
        title: "A Sunrise Adventure at Mayon Volcano",
        slug: "mayon-volcano-sunrise-adventure",
        excerpt:
            "Experience the breathtaking sunrise views of Mayon Volcano and discover the best viewing spots in Bicol.",
        image:
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Top Local Food Spots in Daraga",
        slug: "daraga-food-trip",
        excerpt:
            "A food trip around Daraga featuring must-try Bicolano dishes and hidden local restaurants.",
        image:
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Exploring the Green Hills of Camalig",
        slug: "camalig-hills-adventure",
        excerpt:
            "Discover scenic viewpoints and relaxing nature walks around Camalig’s rolling hills.",
        image:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
    }
]
</script>