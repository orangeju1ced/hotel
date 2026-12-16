<script>
import * as requests from "@/helpers/requests";

export default {
    data() {
        return {
            edit: true,
            exists: true,
            booking: {},

            newStatus: 0,
            success: false,
            error: false
        };
    },

    methods: {
        async getBooking() {
            try {
                const response = await requests.getBooking(this.$route.params.id);

                // code didn't return anything
                if (response.error) {
                    this.exists = false;
                    return;
                }

                this.booking = response.data;
            } catch (e) {
                console.log(e);
            }
        },

        async saveStatus() {
            this.error = false;
            this.success = false;

            try {
                if (this.newStatus == 0) {
                    this.error = true;
                    return;
                }

                const response = await requests.updateBookingStatus(this.booking.id, this.newStatus);
                this.success = true;
            } catch (e) {
                console.error(e, e.data);
                this.error = true;
            }
        }
    },

    mounted() {
        this.getBooking();

        if (this.$auth.token == undefined || this.$auth.token == "") {
            this.edit = false;
        }
    }
};
</script>

<template>
    <div class="container w-80 border">
        <section class="p-5" v-if="exists">
            <div class="d-flex justify-content-between">
                <h2>Заявка на бронирование номера</h2>
                <div class="badge bg-primary">
                    <h2>{{ booking.code }}</h2>
                </div>
            </div>

            <div class="my-2">
                <b>Категория номера:</b> {{ booking.room_category }}
            </div>

            <div class="my-2">
                <b>Email:</b> {{ booking.email }}
            </div>

            <div class="my-2">
                <b>Телефон:</b> {{ booking.phone }}
            </div>

            <div class="my-2">
                <b>Город:</b> {{ booking.city }}
            </div>

            <div class="row mt-4">
                <div class="col-4" v-for="(guest, index) in booking.guests" :id="guest.id">
                    <div class="card mb-4">
                        <div class="card-header d-flex justify-content-between bg-secondary bg-opacity-75 text-white">
                            <h5 class="card-title">
                                Гость №{{ index + 1 }}
                            </h5>
                        </div>

                        <div class="card-body">
                            <div><b>ФИО: </b>{{ `${guest.surname} ${guest.name} ${guest.patronymic}` }}</div>
                            <div><b>Дата рождения: </b>{{ guest.birthday }}</div>
                            <div><b>Пол: </b>{{ guest.gender }}</div>
                            <div><b>Тип документа: </b>{{ guest.document_type }}</div>
                            <div><b>Номер документа: </b>{{ guest.document_number }}</div>
                        </div>
                    </div>
                </div>
            </div>

            <form v-if="edit">
                <label class="form-label"><b>Статус заявки: </b></label>

                <select class="form-select" aria-label="Default select example" v-model="newStatus">
                    <option selected disabled value="0" aria-disabled="true">Статус заявки</option>
                    <option value="1">Ожидание</option>
                    <option value="2">Согласована</option>
                    <option value="3">Отлонена</option>
                </select>

                <button class="btn btn-success mt-4" @click.prevent="saveStatus()">Сохранить</button>
            </form>

            <div class="alert alert-success my-3" v-if="success">
                Обновлено успешно!
            </div>

            <div class="alert alert-danger my-3" v-if="error">
                Что-то пошло не так!
            </div>
        </section>

        <section class="p-5" v-else>
            <div class="alert alert-danger">
                Этой записи не существует!
            </div>
        </section>
    </div>
</template>

<style scoped>
.container {
    margin-top: 100px;
    margin-bottom: 50px;
}
</style>