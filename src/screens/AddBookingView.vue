<script>
import CategoryCard from "@/components/CategoryCard.vue";
import * as requests from "@/helpers/requests";

export default {
    components: {
        CategoryCard
    },

    data() {
        return {
            categories: null,

            arrDate: null,
            depDate: null,
            visitors: [],
            roomCategory: null,
            email: null,
            phone: null,
            city: null,

            error: false
        };
    },

    computed: {
        minArrDate() {
            const today = new Date();
            today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
            return today.toISOString().split('T')[0];
        },

        minDepDate() {
            if (!this.arrDate) return this.minArrDate;

            const nextDay = new Date(this.arrDate);
            nextDay.setDate(nextDay.getDate() + 1);
            return nextDay.toISOString().split('T')[0];
        }
    },

    watch: {
        // Automatically clear depDate if the user changes arrDate to a date after depDate
        arrDate(newArr) {
            if (this.depDate && newArr >= this.depDate) {
                this.depDate = '';
            }
        },
    },

    methods: {
        async getCategories() {
            const response = await requests.getCategories();
            this.categories = response.data;

            this.categories.forEach(element => {
                element.enabled = false;
                element.price = "?";
            });

            console.log(response.data);
        },

        setCategory(id) {
            this.categories.forEach(element => {
                element.enabled = false;
            });

            const selected = this.categories.find(category => category.id == id);
            selected.enabled = true;
            this.roomCategory = selected.id;
        },

        addVisitor() {
            this.visitors.push({
                id: this.visitors.length + 1,

                name: null,
                surname: null,
                patronymic: null,

                birthday: null,
                gender: null,

                documentType: null,
                documentNumber: null
            });
        },

        async processBooking() {
            this.error = false;

            try {
                const response = await requests.createBooking({
                    arr_date: this.arrDate,
                    dep_date: this.depDate,
                    room_category_id: this.roomCategory,

                    email: this.email,
                    phone: this.phone,
                    city: this.city,
                    guests: this.visitors
                });

                this.$router.push(`/booking/${response.data.code}`);
            } catch (e) {
                console.log(e.data);
                this.error = true;
            }
        },

        async getPrices() {
            if (!this.arrDate || !this.depDate) return;

            for (const category of this.categories) {
                try {
                    const response = await requests.getStayCost({
                        arr_date: this.arrDate, 
                        dep_date: this.depDate,
                        room_category_id: category.id
                    });

                    const prices = response.data;
                    let result = 0;
                    
                    for (const price of prices) {
                        result += price.value;
                    }

                    category.price = result;
                } catch (e) {
                    console.error(e, e.data)
                }
            }
        }
    },

    mounted() {
        const routeState = window.history.state;
        this.arrDate = routeState.arr_date;
        this.depDate = routeState.dep_date;

        this.getCategories();

        for (let i = 0; i < routeState.number_of_guests; i++) {
            this.visitors.push({
                id: i + 1,

                name: null,
                surname: null,
                patronymic: null,

                birthday: null,
                gender: null,

                document_type_id: null,
                document_number: null
            });
        }
    }
};
</script>

<template>
    <div class="container w-85 border bg-light">
        <section class="p-5">
            <div class="mb-4 d-flex justify-content-between align-items-center">
                <h2>Заявка на бронирование номера</h2>
            </div>

            <form>
                <div class="row">
                    <div class="col-6 mb-3">
                        <div class="form-outline mb-2">
                            <label class="form-label">Дата заезда *</label>
                            <input type="date" class="form-control" :min="minArrDate" v-model="arrDate">
                        </div>
                    </div>

                    <div class="col-6 mb-3">
                        <div class="form-outline mb-2">
                            <label class="form-label">Дата отъезда *</label>
                            <input type="date" class="form-control" :min="minDepDate" v-model="depDate">
                        </div>
                    </div>
                </div>

                <div class="form-outline mb-4">
                    <button class="btn btn-warning my-2" @click.prevent="getPrices()">Обновить цены</button>

                    <div class="row">
                        <div class="col-3 mb-3" v-for="category of categories" :key="category.id">
                            <div class="card h-100">
                                <img class="card-img-top" :src="category.photo" alt="placeholder">

                                <div class="card-img-overlay pe-none">
                                    <div class="d-flex justify-content-between">
                                        <span class="badge bg-info mb-3">{{ category.price }} руб</span>

                                        <button class="btn"
                                            :class="category.enabled ? 'btn-warning' : 'btn-outline-warning'"
                                            @click.prevent="setCategory(category.id)">
                                            Выбрать
                                        </button>
                                    </div>
                                </div>

                                <div class="card-body">
                                    <p class="card-text">
                                        <small class="text-muted">{{ category.code }}</small>
                                    </p>

                                    <h5 class="card-title">{{ category.name }}</h5>

                                    <div class="d-flex flex-row mb-2">
                                        <div class="m-1">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15"
                                                fill="currentColor" class="bi bi-arrows-angle-expand text-primary"
                                                viewBox="0 0 16 16">
                                                <path fill-rule="evenodd"
                                                    d="M5.828 10.172a.5.5 0 0 0-.707 0l-4.096 4.096V11.5a.5.5 0 0 0-1 0v3.975a.5.5 0 0 0 .5.5H4.5a.5.5 0 0 0 0-1H1.732l4.096-4.096a.5.5 0 0 0 0-.707zm4.344-4.344a.5.5 0 0 0 .707 0l4.096-4.096V4.5a.5.5 0 1 0 1 0V.525a.5.5 0 0 0-.5-.5H11.5a.5.5 0 0 0 0 1h2.768l-4.096 4.096a.5.5 0 0 0 0 .707z">
                                                </path>
                                            </svg>

                                            <small> {{ category.square }} кв.м </small>
                                        </div>

                                        <div class="m-1">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15"
                                                fill="currentColor" class="bi bi-layout-split text-primary"
                                                viewBox="0 0 16 16">
                                                <path
                                                    d="M0 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3zm8.5-1v12H14a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H8.5zm-1 0H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h5.5V2z" />
                                            </svg>

                                            <small> {{ category.number_of_rooms }} комн. </small>
                                        </div>

                                        <div class="m-1">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15"
                                                fill="currentColor" class="bi bi-people text-primary"
                                                viewBox="0 0 16 16">
                                                <path
                                                    d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1h8zm-7.978-1A.261.261 0 0 1 7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002a.274.274 0 0 1-.014.002H7.022zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM6.936 9.28a5.88 5.88 0 0 0-1.23-.247A7.35 7.35 0 0 0 5 9c-4 0-5 3-5 4 0 .667.333 1 1 1h4.216A2.238 2.238 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816zM4.92 10A5.493 5.493 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275zM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0zm3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
                                            </svg>

                                            <small> до {{ category.guests }} мест. </small>
                                        </div>
                                    </div>

                                    <div>Cвободных номеров: {{ category.number_of_apartments }}</div>

                                    <RouterLink :to="`/category/${category.id}`" class="btn btn-primary mt-3 pe-auto">Подробнее</RouterLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="row mb-4">
                    <div class="col-12 mb-3" v-for="visitor in visitors" :id="visitor.id">
                        <div class="card">
                            <div
                                class="card-header d-flex justify-content-between bg-secondary bg-opacity-75 text-white">
                                <h5 class="card-title">
                                    Данные гостя {{ visitor.id }}
                                </h5>
                                <button type="button" class="btn-close btn-close-white" aria-label="Close"
                                    disabled></button>
                            </div>

                            <div class="card-body">
                                <div class="row">
                                    <div class="form-outline mb-4 col-4">
                                        <label class="form-label">Фамилия</label>
                                        <input type="text" class="form-control" v-model="visitor.surname">
                                    </div>

                                    <div class="form-outline mb-4 col-4">
                                        <label class="form-label">Имя *</label>
                                        <input type="text" class="form-control" v-model="visitor.name">
                                    </div>

                                    <div class="form-outline mb-4 col-4">
                                        <label class="form-label">Отчество</label>
                                        <input type="text" class="form-control" v-model="visitor.patronymic">
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-6 mb-3">
                                        <div class="form-outline mb-2">
                                            <label class="form-label">Дата рождения *</label>
                                            <input type="date" class="form-control" v-model="visitor.birthday">
                                        </div>
                                    </div>

                                    <div class="col-6 mb-3">
                                        <label class="form-label">Пол *</label>
                                        <div class="d-flex flex-row border p-1">
                                            <div class="form-check mx-2">
                                                <input class="form-check-input" type="radio" name="м" value="м"
                                                    v-model="visitor.gender">
                                                <label class="form-check-label" for="м">
                                                    мужской
                                                </label>
                                            </div>

                                            <div class="form-check mx-2">
                                                <input class="form-check-input" type="radio" name="ж" value="ж"
                                                    v-model="visitor.gender">
                                                <label class="form-check-label" for="ж">
                                                    женский
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="row">
                                    <label class="form-label">Документ, удостоверяющий личность*</label>
                                    <div class="input-group mb-3">
                                        <select class="form-select" aria-label="Default select example"
                                            v-model="visitor.document_type_id">
                                            <option selected disabled value="">Выбор типа документа</option>
                                            <option value="1">One</option>
                                            <option value="2">Two</option>
                                            <option value="3">Three</option>
                                        </select>

                                        <input type="text" class="form-control" placeholder="Номер документа"
                                            v-model="visitor.document_number">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="d-grid gap-2">
                    <button type="button" class="btn btn-outline-primary small" @click.prevent="addVisitor()">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                            class="bi bi-person-plus-fill" viewBox="0 0 16 16">
                            <path d="M1 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                            <path fill-rule="evenodd"
                                d="M13.5 5a.5.5 0 0 1 .5.5V7h1.5a.5.5 0 0 1 0 1H14v1.5a.5.5 0 0 1-1 0V8h-1.5a.5.5 0 0 1 0-1H13V5.5a.5.5 0 0 1 .5-.5z" />
                        </svg>

                        Добавить гостя
                    </button>
                </div>

                <div class="row mt-5">
                    <div class="col-6 mb-3">
                        <div class="form-outline mb-2">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-control" v-model="email">
                        </div>
                    </div>

                    <div class="col-6 mb-3">
                        <div class="form-outline mb-2">
                            <label class="form-label">Телефон</label>
                            <input type="text" class="form-control" v-model="phone">
                        </div>
                    </div>
                </div>

                <div class="form-outline mb-4">
                    <label class="form-label">Город</label>
                    <input type="text" class="form-control" v-model="city">
                </div>

                <button class="btn btn-success mt-4" @click.prevent="processBooking()">Бронировать</button>

                <div class="row mt-5" v-if="error">
                    <div class="alert alert-danger">
                        Не получилось выполнить запрос! Проверьте введенные данные и убедитесь что обязательные поля
                        заполнены верно.
                    </div>
                </div>
            </form>
        </section>
    </div>
</template>

<style scoped>
.container {
    margin-top: 100px;
    margin-bottom: 50px;
}
</style>