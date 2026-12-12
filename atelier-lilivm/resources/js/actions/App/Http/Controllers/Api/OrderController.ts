import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\OrderController::index
 * @see app/Http/Controllers/Api/OrderController.php:15
 * @route '/api/orders'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/api/orders',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\OrderController::index
 * @see app/Http/Controllers/Api/OrderController.php:15
 * @route '/api/orders'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\OrderController::index
 * @see app/Http/Controllers/Api/OrderController.php:15
 * @route '/api/orders'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\OrderController::index
 * @see app/Http/Controllers/Api/OrderController.php:15
 * @route '/api/orders'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\OrderController::index
 * @see app/Http/Controllers/Api/OrderController.php:15
 * @route '/api/orders'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\OrderController::index
 * @see app/Http/Controllers/Api/OrderController.php:15
 * @route '/api/orders'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\OrderController::index
 * @see app/Http/Controllers/Api/OrderController.php:15
 * @route '/api/orders'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Api\OrderController::show
 * @see app/Http/Controllers/Api/OrderController.php:31
 * @route '/api/orders/{orderNumber}'
 */
export const show = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/api/orders/{orderNumber}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\OrderController::show
 * @see app/Http/Controllers/Api/OrderController.php:31
 * @route '/api/orders/{orderNumber}'
 */
show.url = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { orderNumber: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    orderNumber: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        orderNumber: args.orderNumber,
                }

    return show.definition.url
            .replace('{orderNumber}', parsedArgs.orderNumber.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\OrderController::show
 * @see app/Http/Controllers/Api/OrderController.php:31
 * @route '/api/orders/{orderNumber}'
 */
show.get = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\OrderController::show
 * @see app/Http/Controllers/Api/OrderController.php:31
 * @route '/api/orders/{orderNumber}'
 */
show.head = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\OrderController::show
 * @see app/Http/Controllers/Api/OrderController.php:31
 * @route '/api/orders/{orderNumber}'
 */
    const showForm = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\OrderController::show
 * @see app/Http/Controllers/Api/OrderController.php:31
 * @route '/api/orders/{orderNumber}'
 */
        showForm.get = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\OrderController::show
 * @see app/Http/Controllers/Api/OrderController.php:31
 * @route '/api/orders/{orderNumber}'
 */
        showForm.head = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
const OrderController = { index, show }

export default OrderController