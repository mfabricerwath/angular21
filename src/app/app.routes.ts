import { Routes } from '@angular/router';
import { DataBinding } from './pages/data-binding/data-binding';
import { AddEmployee } from './pages/add-employee/add-employee';
import { EmployeeList } from './pages/employee-list/employee-list';
import { Variables } from './pages/variables/variables';
import { NotFound } from './pages/not-found/not-found';
import { Signals } from './pages/signals/signals';
import { ControlFlow } from './pages/control-flow/control-flow';
import { AttributeDirective } from './pages/attribute-directive/attribute-directive';
import { TemplateForm } from './pages/template-form/template-form';
import { ReactiveForm } from './pages/reactive-form/reactive-form';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'data-binding',
        pathMatch: 'full'   
    },
    {
        path: 'add-employee',
        component: AddEmployee,
    },
    {
        path: 'employee-list',
        component:EmployeeList,
    },
    {
        path: 'controlFlow',
        component: ControlFlow,

    },
    {
        path:'data-binding',
        component: DataBinding,
    },
    {
        path: 'variables',
        component: Variables,
    },
    {
        path: 'signals',
        component: Signals,
    },
    {
        path: 'attribute-directive',
        component: AttributeDirective,
    },
    {
        path: 'template-form',
        component: TemplateForm,
    },
    {
        path: 'reactive-form',
        component: ReactiveForm,
    },
     {
        path:'**',
        component: NotFound,
    }
];
