
require('./bootstrap');

window.Vue = require('vue').default;
import vueRouter from 'vue-router';
Vue.use(vueRouter);
// import {routes} from './routes/routes';
const router=new vueRouter({
    mode:'history',
    // routes
   routes:require('./routes/routes').routes
});

// Vue.component('home', require('./components/backend/home.vue').default);
// Vue.component('home', require('./components/ExampleComponent.vue').default);


const app = new Vue({
    el: '#app',
    router
});
