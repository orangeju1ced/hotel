<script>
import * as requests from "@/helpers/requests";

export default {
    data() {
        return {
            searchQuery: ""
        };
    },

    methods: {
        async processSearch() {
            this.$router.push(`/booking/${this.searchQuery}`);
        },

        async processLogout() {
            try {
                const response = await requests.logout()
                console.log(response)
            } catch (e) {
                console.log(e, e.data)
            }
        }
    }
};
</script>

<template>
    <header class="text-white header" :class="$route.fullPath == '/' ? 'header-transparent' : 'header-solid'">
        <div class="mask h-100 header-content">
            <div class="container d-flex justify-content-between py-2">
                <RouterLink to="/" class="navbar-brand text-white">
                    <strong>HOTEL</strong>
                </RouterLink>

                <nav class="nav nav-pills">
                    <RouterLink class="nav-link text-white" to="/">Главная</RouterLink>

                    <RouterLink class="nav-link text-white" to="/login" v-if="!$auth.token">Вход</RouterLink>
                    <RouterLink class="nav-link text-white" to="/" v-else @click="processLogout()">Выход</RouterLink>

                    <RouterLink class="nav-link text-white" to="/manage" v-if="$auth.token">Управление</RouterLink>
                </nav>

                <div>
                    <div class="input-group">
                        <input class="form-control" type="search" placeholder="Поиск заявки по коду" aria-label="Search"
                            v-model="searchQuery">

                        <div class="input-group-append">
                            <button class="btn btn-outline-light btn-search" @click="processSearch()">Найти</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>

<style scoped>
.header {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
}

.header-transparent {
    background-image: linear-gradient(to bottom,
            rgba(0, 0, 0, 0.7),
            rgba(255, 255, 255, 0));
}

.header-solid {
    background-color: rgb(88, 88, 255);
}

.btn-search {
    border-radius: 0 5px 5px 0;
}
</style>