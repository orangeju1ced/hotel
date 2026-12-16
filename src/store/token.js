import { reactive, watch } from 'vue';

const KEY = 'token';

export const auth = reactive({
    token: localStorage.getItem(KEY) || ''
});

// state -> localStorage (sync so it's written immediately, e.g. before an axios call)
watch(
    () => auth.token,
    (val) => {
        if (val) localStorage.setItem(KEY, val);
        else localStorage.removeItem(KEY);
    },
    { flush: 'sync' }
);

// localStorage -> state (changes made in other tabs, or localStorage.clear())
window.addEventListener('storage', (e) => {
    if (e.key === KEY || e.key === null) {
        auth.token = localStorage.getItem(KEY) || '';
    }
});