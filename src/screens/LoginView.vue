<script>
import * as requests from "@/helpers/requests";

export default {
    data() {
        return {
            login: null,
            password: null
        }
    },

    methods: {
        async processLogin() {
            try {
                const response = await requests.login(this.login, this.password)
                this.$router.push("/manage")
            } catch (e) {
                console.error(e.data)
            }
        }
    }
}
</script>

<template>
    <div class="d-flex justify-content-center content">
        <section class="p-5 border bg-light col-3 rounded">
            <div class="mb-4 d-flex justify-content-between align-items-center">
                <h2>Вход</h2>
            </div>

            <form class="rounded-3">
                <div class="mb-3">
                    <label>Логин</label>
                    <input type="text" class="form-control" placeholder="Логин" v-model="login">
                </div>

                <div class="mb-3">
                    <label>Пароль</label>
                    <input type="password" class="form-control" placeholder="Пароль" v-model="password">
                </div>

                <button class="btn btn-success" @click.prevent="processLogin()">Войти</button>
            </form>
        </section>
    </div>
</template>

<style lang="css" scoped>
.content {
    margin-top: 100px;
}
</style>