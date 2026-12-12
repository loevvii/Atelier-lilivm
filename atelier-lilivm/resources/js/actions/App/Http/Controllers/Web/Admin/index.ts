import DashboardController from './DashboardController'
import ProductController from './ProductController'
import CategoryController from './CategoryController'
import InventoryController from './InventoryController'
import OrderController from './OrderController'
const Admin = {
    DashboardController: Object.assign(DashboardController, DashboardController),
ProductController: Object.assign(ProductController, ProductController),
CategoryController: Object.assign(CategoryController, CategoryController),
InventoryController: Object.assign(InventoryController, InventoryController),
OrderController: Object.assign(OrderController, OrderController),
}

export default Admin