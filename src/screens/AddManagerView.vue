<script>
import * as requests from "@/helpers/requests";

export default {
    data() {
        return {
            name: null,
            surname: null,
            patronymic: null,
            login: null,
            password: null,
            photo: null,

            success: false,
            error: false
        };
    },

    methods: {
        imageChange(event) {
            this.photo = event.target.files[0];
        },

        async createManager() {
            this.success = false;
            this.error = false;

            try {
                const response = await requests.createManager({
                    photo_file: this.photo,
                    name: this.name,
                    surname: this.surname,
                    patronymic: this.patronymic,
                    login: this.login,
                    password: this.password
                });

                console.log(response)

                this.success = true;
            } catch (e) {
                console.log(e, e.data);
                this.error = true;
            }
        }
    }
};
</script>

<template>
    <section class="container p-5 border bg-light col-4">
        <div class="mb-4 d-flex justify-content-between align-items-center">
            <h2>Добавление менеджера</h2>
        </div>

        <div class="my-3 alert alert-success" v-if="success">
            Создано успешно!
        </div>

        <div class="my-3 alert alert-danger" v-if="error">
            Что-то пошло не так!
        </div>

        <form class="rounded-3">
            <div class="mb-3">
                <label>Фамилия</label>
                <input type="text" class="form-control" placeholder="Фамилия" v-model="surname">
            </div>

            <div class="mb-3">
                <label>Имя *</label>
                <input type="text" class="form-control" placeholder="Имя" v-model="name">
            </div>

            <div class="mb-3">
                <label>Отчество</label>
                <input type="text" class="form-control" placeholder="Отчество" v-model="patronymic">
            </div>

            <div class="mb-3">
                <label>Логин *</label>
                <input type="text" class="form-control" placeholder="Логин" v-model="login">
            </div>

            <div class="mb-3">
                <label>Пароль</label>
                <input type="password" class="form-control" placeholder="Пароль" v-model="password">
            </div>

            <div class="mb-3">
                <label>Фото *</label>
                <input type="file" class="form-control" accept="image/*" @change="imageChange">
            </div>

            <button class="btn btn-success mt-3" @click.prevent="createManager()">Добавить</button>
        </form>
    </section>
</template>

<style lang="css" scoped>
.container {
    margin-top: 150px;
}
</style>