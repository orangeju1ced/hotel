<script>
import * as requests from "@/helpers/requests";

export default {
    data() {
        return {
            arrDate: null,
            depDate: null,
            numberOfGuests: null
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
        }
    },

    methods: {
        processBooking() {
            this.$router.push({
                name: "add-booking",
                state: {
                    arr_date: this.arrDate,
                    dep_date: this.depDate,
                    number_of_guests: this.numberOfGuests
                }
            });
        }
    }
};
</script>

<template>
    <div class="app">
        <div class="container d-flex justify-content-center">
            <div class="bg-dark rounded-3 p-5 position-absolute top-50 start-50 translate-middle home-form">

                <h3 class="text-white">Бронирование номера</h3>
                <div class="row">
                    <div class="col-4">
                        <div class="form-outline mb-4">
                            <label class="form-label text-white-50">Дата заезда *</label>
                            <input type="date" class="form-control" :min="minArrDate" v-model="arrDate">
                        </div>
                    </div>

                    <div class="col-4">
                        <div class="form-outline mb-4">
                            <label class="form-label text-white-50">Дата выезда *</label>
                            <input type="date" class="form-control" :min="minDepDate" v-model="depDate">
                        </div>
                    </div>

                    <div class="col-4">
                        <div class="form-outline mb-4">
                            <label class="form-label text-white-50">Количество гостей *</label>
                            <select class="form-select" aria-label="Default select example" v-model="numberOfGuests">
                                <option selected disabled value="">Количество</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="d-flex justify-content-end">
                    <button class="btn btn-success btn-block" @click="processBooking()">Бронировать</button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.home-form {
    --bs-bg-opacity: .7;
}

.app {
    background-image: url('/images/hotel.jpg');
    background-size: cover;
    height: 100vh;
}
</style>