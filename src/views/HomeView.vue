<template>
  <div class="min-h-screen bg-gradient-to-br from-brand-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 flex flex-col">
    <!-- Navbar -->
    <nav class="fixed top-0 w-full z-50 glass dark:glass-dark shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16 items-center">
          <div class="flex-shrink-0 flex items-center">
            <span class="font-bold text-2xl bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">ParentingPlan</span>
          </div>
          <div class="hidden md:flex space-x-8">
            <a href="#" class="text-gray-900 dark:text-white hover:text-brand-700 dark:hover:text-brand-300 font-bold transition-colors">Features</a>
            <a href="#" class="text-gray-900 dark:text-white hover:text-brand-700 dark:hover:text-brand-300 font-bold transition-colors">Resources</a>
            <router-link to="/login" class="text-gray-900 dark:text-white hover:text-brand-700 dark:hover:text-brand-300 font-bold transition-colors">Login</router-link>
          </div>
          <div>
            <router-link to="/wizard" class="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg hover:shadow-brand-500/30 transform hover:-translate-y-0.5">
              Start Plan
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <main class="flex-grow flex items-center justify-center pt-20 px-4">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-8">
          Put Your <span class="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">Child First</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-700 dark:text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
          Create a comprehensive, safety-focused parenting plan step-by-step. 
          Simple, secure, and designed for your child's well-being.
        </p>
        
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <router-link to="/wizard" class="group relative px-8 py-4 bg-brand-600 rounded-full text-white font-bold text-lg shadow-xl transition-all hover:bg-brand-700 hover:scale-105 active:scale-95 overflow-hidden">
            <span class="relative z-10">Create My Plan</span>
            <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </router-link>
          
          <router-link to="/learn-more" class="px-8 py-4 bg-white dark:bg-slate-800 text-gray-900 dark:text-white rounded-full font-bold text-lg shadow-md hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700 hover:border-brand-300 dark:hover:border-brand-700">
            Learn More
          </router-link>
        </div>

        <!-- Features Grid -->
        <div class="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div class="p-6 bg-white/50 dark:bg-slate-800/50 rounded-2xl border border-white/50 dark:border-slate-700 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4 text-blue-700 dark:text-blue-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Step-by-Step Guidance</h3>
            <p class="text-gray-700 dark:text-gray-300">Simple questions guide you through every detail, like a digital expert by your side.</p>
          </div>
          
          <div class="p-6 bg-white/50 dark:bg-slate-800/50 rounded-2xl border border-white/50 dark:border-slate-700 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4 text-purple-700 dark:text-purple-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Private & Secure</h3>
            <p class="text-gray-700 dark:text-gray-300">Fill out your plan individually. Share only what you want, when you're ready.</p>
          </div>

          <div class="p-6 bg-white/50 dark:bg-slate-800/50 rounded-2xl border border-white/50 dark:border-slate-700 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <div class="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center mb-4 text-pink-700 dark:text-pink-400">
               <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Child-Centered</h3>
            <p class="text-gray-700 dark:text-gray-300">Focuses on the safety and emotional needs of your children above all else.</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
// Home View logic
</script>
