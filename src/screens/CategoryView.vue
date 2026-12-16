<script>
import * as requests from "@/helpers/requests";

export default {
    data() {
        return {
            category: {},
            exists: true
        };
    },

    methods: {
        async getCategory() {
            try {
                const response = await requests.getCategory(this.$route.params.id);

                // code didn't return anything
                if (response.error) {
                    this.exists = false;
                    return;
                }

                this.category = response.data;
                console.log(this.category)
            } catch (e) {
                console.error(e, e.data);
            }
        }
    },

    mounted() {
        this.getCategory();
    }
};
</script>

<template>
    <div class="container">
        <section class="py-5">
            <div class="row">
                <div class="col-5">
                    <img 
                        class="mb-4 w-100" 
                        alt="placeholder"
                        :src="category.photo"

                        onerror="this.onerror=null; this.src='/images/placeholder-blue.png';" 
                    >
                </div>

                <div class="col-7">
                    <h2 class="mb-2">{{ category.name }}</h2>
                    <div class="text-muted">{{ category.code }}</div>

                    <hr>

                    <div class="d-flex flex-row">
                        <div class="m-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                                class="bi bi-arrows-angle-expand text-primary" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                    d="M5.828 10.172a.5.5 0 0 0-.707 0l-4.096 4.096V11.5a.5.5 0 0 0-1 0v3.975a.5.5 0 0 0 .5.5H4.5a.5.5 0 0 0 0-1H1.732l4.096-4.096a.5.5 0 0 0 0-.707zm4.344-4.344a.5.5 0 0 0 .707 0l4.096-4.096V4.5a.5.5 0 1 0 1 0V.525a.5.5 0 0 0-.5-.5H11.5a.5.5 0 0 0 0 1h2.768l-4.096 4.096a.5.5 0 0 0 0 .707z">
                                </path>
                            </svg>

                            {{ category.square }} кв.м
                        </div>

                        <div class="m-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                                class="bi bi-layout-split text-primary" viewBox="0 0 16 16">
                                <path
                                    d="M0 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3zm8.5-1v12H14a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H8.5zm-1 0H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h5.5V2z" />
                            </svg>

                            {{ category.number_of_rooms }} комн.
                        </div>

                        <div class="m-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                                class="bi bi-people text-primary" viewBox="0 0 16 16">
                                <path
                                    d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1h8zm-7.978-1A.261.261 0 0 1 7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002a.274.274 0 0 1-.014.002H7.022zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM6.936 9.28a5.88 5.88 0 0 0-1.23-.247A7.35 7.35 0 0 0 5 9c-4 0-5 3-5 4 0 .667.333 1 1 1h4.216A2.238 2.238 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816zM4.92 10A5.493 5.493 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275zM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0zm3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
                            </svg>

                            до {{ category.guests }} мест.
                        </div>
                    </div>

                    <hr>

                    <p class="mt-3">
                        {{ category.description }}
                    </p>

                    <div class="border bg-light">
                        <div class="m-3" v-for="icon in category.service_icons">
                            <span v-html="icon.code"></span>

                            {{ icon.name }}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<style lang="css" scoped>
.container {
    margin-top: 100px;
}
</style>