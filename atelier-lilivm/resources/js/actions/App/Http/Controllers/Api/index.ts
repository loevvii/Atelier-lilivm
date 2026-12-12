import AuthController from './AuthController'
import ProductController from './ProductController'
import CategoryController from './CategoryController'
import CartController from './CartController'
import CheckoutController from './CheckoutController'
import OrderController from './OrderController'
import Admin from './Admin'
const Api = {
    AuthController: Object.assign(AuthController, AuthController),
ProductController: Object.assign(ProductController, ProductController),
CategoryController: Object.assign(CategoryController, CategoryController),
CartController: Object.assign(CartController, CartController),
CheckoutController: Object.assign(CheckoutController, CheckoutController),
OrderController: Object.assign(OrderController, OrderController),
Admin: Object.assign(Admin, Admin),
}

export default Api