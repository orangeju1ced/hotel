<script>
import * as requests from "@/helpers/requests";

export default {
    data() {
        return {
            admin: true,
            bookings: null,
            prices: null,
            managers: null,

            fireError: false,
            priceError: false
        };
    },

    methods: {
        async getManagers() {
            try {
                const response = await requests.getManagers();

                if (Object.hasOwn(response, "error")) {
                    this.admin = false;
                    return;
                }

                this.managers = response.data;
            } catch (e) {
                console.error(e);
            }
        },

        async getPrices() {
            try {
                const response = await requests.getPrices();

                if (Object.hasOwn(response, "error")) {
                    this.admin = false;
                    return;
                }

                this.prices = response.data;
            } catch (e) {
                console.error(e);
            }
        },

        async getBookings() {
            try {
                const response = await requests.getBookings();

                this.bookings = response.data;
            } catch (e) {
                console.error(e);
            }
        },

        openBooking(code) {
            this.$router.push(`/booking/${code}`);
        },

        async processFiring(id) {
            this.fireError = false;

            try {
                const response = await requests.dismissManager(id);
                this.getManagers();
            } catch (e) {
                console.log(e, e.data);
                this.fireError = true;
            }
        },

        async updatePrice(id, value) {
            this.priceError = false;

            try {
                const response = await requests.updatePrice(id, value)
                console.log(response);
            } catch (e) {
                console.error(e, e.data)
                this.priceError = true;
            }
        }
    },

    mounted() {
        this.getManagers();
        this.getPrices();
        this.getBookings();
    }
};
</script>

<template>
    <div class="container my-5">
        <section class="py-5" v-show="admin">
            <div class="mb-4 d-flex justify-content-between align-items-center">
                <h2>Управление менеджерами <span class="text-secondary">• Администрация</span></h2>
                <RouterLink to="/hire" class="btn btn-sm btn-success">Добавить менеджера</RouterLink>
            </div>

            <div class="my-3 alert alert-danger" v-if="fireError">
                Что-то пошло не так!
            </div>

            <table class="table">
                <tr>
                    <th>#</th>
                    <th>ФИО</th>
                    <th>login</th>
                    <th>Статус</th>
                    <th>Фото</th>
                    <th></th>
                </tr>

                <tr v-for="manager in managers" :id="manager.id" class="table-row">
                    <td>{{ manager.id }}</td>
                    <td>{{ `${manager.surname} ${manager.name} ${manager.patronymic}` }}</td>
                    <td>{{ manager.login }}</td>
                    <td>{{ manager.status }}</td>
                    <td>
                        <img 
                            :src="manager.photo_file"
                            class="img-thumbnail image" 
                            width="100px" 

                            onerror="this.onerror=null; this.src='/images/reviews-user-photo.jpg';" 
                            alt="Image"
                        />
                    </td>
                    <td class="align-middle text-center">
                        <button type="button" class="btn btn-danger btn-sm"
                            @click.prevent="processFiring(manager.id)">Уволить</button>
                    </td>
                </tr>
            </table>
        </section>

        <section class="py-5" v-show="admin">
            <div class="mb-4 d-flex justify-content-between align-items-center">
                <h2>Управление прайсами <span class="text-secondary">• Администрация</span></h2>
                <a href="addPrice.html" class="btn btn-sm btn-success">Добавить прайс</a>
            </div>

            <div class="my-3 alert alert-danger" v-if="priceError">
                Что-то пошло не так!
            </div>

            <table class="table">
                <tr>
                    <th>#</th>
                    <th>code</th>
                    <th>Категория номера</th>
                    <th>Дата начала действия</th>
                    <th>Цена за номер в день</th>
                </tr>

                <tr v-for="price in prices" :id="price.id">
                    <td>{{ price.id }}</td>
                    <td>{{ price.code }}</td>
                    <td>{{ price.room_category }}</td>
                    <td>{{ price.start_date }}</td>
                    <td>
                        <form class="d-flex d-inline-flex">
                            <input type="text" class="form-control" v-model="price.value">
                            <button class="btn btn-primary" @click.prevent="updatePrice(price.id, price.value)">Сохранить</button>
                        </form>
                    </td>
                </tr>
            </table>
        </section>

        <section class="py-5">
            <div class="mb-4 d-flex justify-content-between align-items-center">
                <h2>Управление заявками на бронирование</h2>
            </div>

            <table class="table">
                <tr>
                    <th>#</th>
                    <th>code</th>
                    <th>Статус</th>
                    <th>Дата заезда</th>
                    <th>Дата отъезда</th>
                    <th>Категория номера</th>
                    <th>Действия</th>
                </tr>

                <tr v-for="booking in bookings" :id="booking.id">
                    <td>{{ booking.id }}</td>
                    <td>{{ booking.code }}</td>
                    <td>{{ booking.status }}</td>
                    <td>{{ booking.arr_date }}</td>
                    <td>{{ booking.dep_date }}</td>
                    <td>{{ booking.room_category }}</td>
                    <button class="btn btn-primary btn-sm my-1"
                        @click="openBooking(booking.code)">Редактировать</button>
                </tr>
            </table>
        </section>
    </div>
</template>

<style lang="css" scoped>
td button.btn-danger {
    background-color: #dc3545;
    color: #fff;
}

.image {
    width: 60px;
    height: 60px;
}
</style>