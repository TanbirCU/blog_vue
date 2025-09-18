//  export const routes=[
//         {}
//         // {
//         //     path:'/categories',
//         //     name:'categories.index',
//         //     component:require('./components/CategoryIndex.vue').default
//         // },
//         // {
//         //     path:'/categories/create',
//         //     name:'categories.create',
//         //     component:require('./components/CategoryCreate.vue').default
//         // },
//         // {
//         //     path:'/categories/:id/edit',
//         //     name:'categories.edit',
//         //     component:require('./components/CategoryEdit.vue').default
//         // }
//     ];
import Home from '../components/backend/home.vue';
// import Post from '../components/backend/Post.vue';
// import Category from '../components/backend/Category.vue';

export const routes = [
    { path: '/home', component: Home, name: 'home' },
    // { path: '/post', component: Post, name: 'post' },
    // { path: '/category', component: Category, name: 'category' }
];
