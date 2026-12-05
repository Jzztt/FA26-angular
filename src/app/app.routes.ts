import { Routes } from '@angular/router';
import { DataBinding } from './data-binding/data-binding';
import { Products } from './products/products';
import { Lifecycle } from './lifecycle/lifecycle';
import { Students } from './students/students';
import { StudentCreate } from './student-create/student-create';
import { StudentUpdate } from './student-update/student-update';
import { Register } from './register/register';
import { Login } from './login/login';
import { authGuard } from './guard/auth-guard';

export const routes: Routes = [
    {
        path: 'data-binding',
        component: DataBinding,
    },
    {
        path: 'product',
        component: Products,
    },
    {
        path: 'lifecycle',
        component: Lifecycle,
    },
    {
        path: 'students',
        component: Students,
        canMatch: [authGuard],
    },
    {
        path: 'student-create',
        component: StudentCreate,
    },
    {
        path:'student-update/:id',
        component: StudentUpdate,
    },
    {
        path:'register',
        component: Register,
    },
    {
        path: 'login',
        component: Login,
    }
];