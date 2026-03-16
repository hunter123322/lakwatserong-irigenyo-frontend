<template>
    <PublicLayout>
        <div class="bg-slate-50">

            <!-- HERO -->
            <section class="relative py-24 bg-gradient-to-br from-sky-500 via-emerald-500 to-emerald-700 text-white">
                <div class="max-w-5xl mx-auto px-6 text-center">
                    <h1 class="text-4xl md:text-5xl font-bold tracking-tight">
                        Contact
                    </h1>
                    <p class="mt-4 text-lg text-white/90">
                        Questions, collaborations, or travel tips? Send a message.
                    </p>
                </div>
            </section>

            <!-- CONTACT FORM -->
            <section class="py-20">
                <div class="max-w-5xl mx-auto px-6">

                    <div class="grid md:grid-cols-2 gap-12">

                        <!-- Contact Info -->
                        <div>
                            <h2 class="text-2xl font-bold text-slate-900">
                                Let's Connect
                            </h2>

                            <p class="mt-4 text-slate-600">
                                If you have questions about destinations in Bicol, want to collaborate,
                                or just want to say hello, feel free to send a message.
                            </p>

                            <div class="mt-6 space-y-3 text-slate-600">
                                <p>Email: hello@lakwatserongirigenyo.com</p>
                                <p>Location: Daraga, Albay</p>
                            </div>
                        </div>

                        <!-- Form -->
                        <form class="bg-white rounded-2xl shadow-md p-8 space-y-6">

                            <div>
                                <label class="block text-sm font-medium text-slate-700 mb-1">
                                    Name
                                </label>
                                <input type="text"
                                    class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                                    placeholder="Your name" />
                            </div>

                            <div>
                                <label class="block text-sm font-medium text-slate-700 mb-1">
                                    Email
                                </label>
                                <input type="email"
                                    class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                                    placeholder="your@email.com" />
                            </div>

                            <div>
                                <label class="block text-sm font-medium text-slate-700 mb-1">
                                    Message
                                </label>
                                <textarea rows="5"
                                    class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                                    placeholder="Write your message..."></textarea>
                            </div>

                            <button type="submit"
                                class="w-full px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-semibold">
                                Send Message
                            </button>

                        </form>

                    </div>

                </div>
            </section>

        </div>
    </PublicLayout>
</template>

<script setup lang="ts">
import PublicLayout from '~/layouts/PublicLayout.vue';
</script>