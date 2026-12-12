import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\CheckoutController::store
 * @see app/Http/Controllers/Api/CheckoutController.php:16
 * @route '/api/checkout'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/api/checkout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\CheckoutController::store
 * @see app/Http/Controllers/Api/CheckoutController.php:16
 * @route '/api/checkout'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\CheckoutController::store
 * @see app/Http/Controllers/Api/CheckoutController.php:16
 * @route '/api/checkout'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\CheckoutController::store
 * @see app/Http/Controllers/Api/CheckoutController.php:16
 * @route '/api/checkout'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\CheckoutController::store
 * @see app/Http/Controllers/Api/CheckoutController.php:16
 * @route '/api/checkout'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const CheckoutController = { store }

export default CheckoutController