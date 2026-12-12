import StorefrontController from './StorefrontController'
import Admin from './Admin'
const Web = {
    StorefrontController: Object.assign(StorefrontController, StorefrontController),
Admin: Object.assign(Admin, Admin),
}

export default Web