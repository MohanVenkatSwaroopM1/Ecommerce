import { Routes } from '@angular/router';
import { HomepageComponent } from './dashboards/homepage/homepage.component';
import { LoginComponent } from './authentication/login/login.component';
import { SignupComponent } from './authentication/signup/signup.component';
import { UserDashboardComponent } from './dashboards/user-dashboard/user-dashboard.component';
import { AdminDashboardComponent } from './dashboards/admin-dashboard/admin-dashboard.component';
import { AddProductsComponent } from './core/add-products/add-products.component';
import { ViewOrdersComponent } from './core/view-orders/view-orders/view-orders.component';
import { ViewOrdersCustomerComponent } from './core/view-orders-customer/view-orders-customer/view-orders-customer.component';
import { UpdateProductComponent } from './core/update-product/update-product/update-product.component';
import { CartComponent } from './core/cart/cart/cart.component';
import { SearchResultsComponent } from './core/search-results/search-results/search-results.component';
import { GuardCustService } from './guards/guard-Customer/guard-cust.service';
import { GuardAdminService } from './guards/guard-Admin/guard-admin.service';

export const routes: Routes = [
    { path: '', redirectTo: '/EcommerceApp', pathMatch: 'full' },
    {path: 'EcommerceApp', component:HomepageComponent},
    {path:'user-dashboard', component:UserDashboardComponent, canActivate: [GuardCustService]},
    {path: 'admin-dashboard', component:AdminDashboardComponent,canActivate: [GuardAdminService]},
    {path: 'login',component:LoginComponent },
    {path: 'signup', component:SignupComponent },
    {path: 'add-products', component:AddProductsComponent, canActivate: [GuardAdminService] },
    {path: 'view-orders', component:ViewOrdersComponent, canActivate: [GuardAdminService] },
    {path: 'view-orders-customer', component:ViewOrdersCustomerComponent, canActivate: [GuardCustService] },
    { path: 'admin/update-product/:id', component: UpdateProductComponent, canActivate: [GuardAdminService] },
    { path: 'view-cart', component: CartComponent, canActivate: [GuardCustService] },
    { path: 'search-results', component: SearchResultsComponent },

];
