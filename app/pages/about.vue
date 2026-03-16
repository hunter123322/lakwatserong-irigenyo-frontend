<template>
    <PublicLayout>
        <div class="bg-slate-50">
            <!-- HERO -->
            <section class="relative py-24 bg-gradient-to-br from-emerald-600 via-emerald-500 to-sky-500 text-white">
                <div class="max-w-5xl mx-auto px-6 text-center">
                    <h1 class="text-4xl md:text-5xl font-bold tracking-tight">
                        About Lakwatserong Irigenyo
                    </h1>
                    <p class="mt-4 text-lg text-white/90">
                        A Bicolano traveler sharing adventures, food trips, and hidden gems across Albay and the Bicol
                        region.
                    </p>
                </div>
            </section>

            <!-- ABOUT -->
            <section class="py-20">
                <div class="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                    <!-- Image -->
                    <div class="rounded-2xl overflow-hidden shadow-lg">
                        <img src="https://scontent.fmnl13-2.fna.fbcdn.net/v/t39.30808-6/472757049_1142050777275110_62207673297942828_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=2a1932&_nc_eui2=AeFftIEL3xuyBt9mpGx8bDOAP967z-2wc_o_3rvP7bBz-gIU_xLXqOXXBM1sDbTeGhQTyV6pTUAPsyusQX6XAFz3&_nc_ohc=kVeThVCR36QQ7kNvwGwl6ge&_nc_oc=Adnla-0oix-f8V9cdPketVF30JJ2GIihfsxEdjbNSiop-ojtw0kaoWLdEeiP6O1BzJQ&_nc_zt=23&_nc_ht=scontent.fmnl13-2.fna&_nc_gid=cnko5obYefYv4GpOCzksrQ&_nc_ss=8&oh=00_AfzsboKnKEpVm16LIZRH-KeQfvBws0c1B7dw5IAi4c31iA&oe=69BDCAAF"
                            alt="Lakwatserong Irigenyo" class="w-full h-full object-cover" />
                    </div>

                    <!-- Text -->
                    <div>
                        <h2 class="text-3xl font-bold text-slate-900">
                            Meet the Blogger
                        </h2>

                        <p class="mt-4 text-slate-600 leading-relaxed">
                            Lakwatserong Irigenyo is a travel blogger from Daraga, Albay who loves exploring the natural
                            beauty,
                            culture, and local food of the Bicol region. From scenic volcano views to hidden waterfalls,
                            this blog documents authentic travel experiences across Albay and nearby provinces.
                        </p>

                        <p class="mt-4 text-slate-600 leading-relaxed">
                            The goal of this blog is to help travelers discover destinations beyond the usual tourist
                            spots,
                            while also highlighting the rich culture and cuisine of Bicol.
                        </p>

                        <NuxtLink to="/blog"
                            class="inline-block mt-6 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-semibold">
                            Read the Blog
                        </NuxtLink>
                    </div>

                </div>
            </section>

            <!-- MISSION -->
            <section class="py-20 bg-white">
                <div class="max-w-6xl mx-auto px-6 text-center">

                    <h2 class="text-3xl font-bold text-slate-900">
                        The Mission
                    </h2>

                    <p class="mt-6 text-slate-600 max-w-3xl mx-auto leading-relaxed">
                        This blog aims to inspire more people to explore Albay and the Bicol region.
                        Through travel stories, guides, and food adventures, Lakwatserong Irigenyo
                        shares local experiences that celebrate nature, culture, and Filipino hospitality.
                    </p>

                </div>
            </section>
        </div>
    </PublicLayout>
</template>

<script setup lang="ts">
import PublicLayout from '~/layouts/PublicLayout.vue';
</script>