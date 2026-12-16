<script>
import * as requests from "@/helpers/requests";

export default {
    data() {
        return {
            categoryId: null,
            price: null,
            date: null,

            error: false,
            success: false,

            categories: null
        };
    },

    methods: {
        async addPrice() {
            this.error = false;
            console.log(this.category, this.price, this.date);

            try {
                const response = await requests.createPrice({
                    room_category_id: this.categoryId,
                    start_date: this.date,
                    value: this.price
                });

                this.success = true;
            } catch (e) {
                console.error(e, e.data);
                this.error = true;
            }
        },

        async getCategories() {
            const response = await requests.getCategories();
            this.categories = response.data;
        }
    },

    mounted() {
        this.getCategories()
    }
};
</script>

<template>
    <section class="container p-5 border bg-light col-4">
        <div class="mb-4 d-flex justify-content-between align-items-center">
            <h2>Добавление прайса</h2>
        </div>

        <div class="my-3 alert alert-success" v-if="success">
            Создано успешно!
        </div>

        <div class="my-3 alert alert-danger" v-if="error">
            Что-то пошло не так!
        </div>

        <form class="rounded-3">
            <div class="mb-3">
                <label>Категория номера</label>
                <select class="form-select" aria-label="Default select example" v-model="categoryId">
                    <option disabled value="">Выбор категории номера</option>
                    <option v-for="category in categories" :key="category.id" :value="category.id">
                        {{ category.name }}
                    </option>
                </select>
            </div>

            <div class="mb-3">
                <label>Сумма</label>
                <input type="text" class="form-control" placeholder="Введите сумму" v-model="price">
            </div>

            <div class="mb-3">
                <label>Дата начала действия</label>
                <input type="date" class="form-control" v-model="date">
            </div>

            <button class="btn btn-success mt-3" @click.prevent="addPrice()">Добавить</button>
        </form>
    </section>
</template>

<style lang="css" scoped>
.container {
    margin-top: 150px;
}
</style>