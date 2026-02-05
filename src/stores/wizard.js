import { defineStore } from 'pinia';
import { initialQuestions } from '../data/initialQuestions';

export const useWizardStore = defineStore('wizard', {
    state: () => ({
        questions: [],
        answers: {},
        currentQuestionIndex: 0,
        loading: false,
        error: null
    }),

    getters: {
        currentQuestion: (state) => state.questions[state.currentQuestionIndex],
        isFirstQuestion: (state) => state.currentQuestionIndex === 0,
        isLastQuestion: (state) => state.currentQuestionIndex === state.questions.length - 1,
        progress: (state) => ((state.currentQuestionIndex + 1) / state.questions.length) * 100,
        totalQuestions: (state) => state.questions.length,
        getAnswer: (state) => (questionId) => state.answers[questionId]
    },

    actions: {
        async loadQuestions() {
            this.loading = true;
            try {
                // TODO: Replace with API call to Netlify Function
                // const response = await fetch('/api/questions');
                // this.questions = await response.json();

                // Simulating API delay
                await new Promise(resolve => setTimeout(resolve, 500));
                this.questions = initialQuestions;

            } catch (err) {
                this.error = "Failed to load parenting plan questions.";
                console.error(err);
            } finally {
                this.loading = false;
            }
        },

        setAnswer(questionId, value) {
            this.answers[questionId] = value;
            // Auto-save logic could go here
            localStorage.setItem('parenting-plan-draft', JSON.stringify(this.answers));
        },

        nextStep() {
            if (this.currentQuestionIndex < this.questions.length) {
                this.currentQuestionIndex++;
            }
        },

        prevStep() {
            if (!this.isFirstQuestion) {
                this.currentQuestionIndex--;
            }
        },

        jumpToStep(index) {
            if (index >= 0 && index < this.questions.length) {
                this.currentQuestionIndex = index;
            }
        },

        loadFromLocalStorage() {
            const saved = localStorage.getItem('parenting-plan-draft');
            if (saved) {
                this.answers = JSON.parse(saved);
            }
        }
    }
});
