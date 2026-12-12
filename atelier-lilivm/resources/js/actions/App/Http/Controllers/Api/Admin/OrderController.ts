import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\Admin\OrderController::index
 * @see app/Http/Controllers/Api/Admin/OrderController.php:18
 * @route '/api/admin/orders'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/api/admin/orders',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\Admin\OrderController::index
 * @see app/Http/Controllers/Api/Admin/OrderController.php:18
 * @route '/api/admin/orders'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\Admin\OrderController::index
 * @see app/Http/Controllers/Api/Admin/OrderController.php:18
 * @route '/api/admin/orders'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\Admin\OrderController::index
 * @see app/Http/Controllers/Api/Admin/OrderController.php:18
 * @route '/api/admin/orders'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\Admin\OrderController::index
 * @see app/Http/Controllers/Api/Admin/OrderController.php:18
 * @route '/api/admin/orders'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\Admin\OrderController::index
 * @see app/Http/Controllers/Api/Admin/OrderController.php:18
 * @route '/api/admin/orders'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\Admin\OrderController::index
 * @see app/Http/Controllers/Api/Admin/OrderController.php:18
 * @route '/api/admin/orders'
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
* @see \App\Http\Controllers\Api\Admin\OrderController::show
 * @see app/Http/Controllers/Api/Admin/OrderController.php:53
 * @route '/api/admin/orders/{orderNumber}'
 */
export const show = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/api/admin/orders/{orderNumber}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\Admin\OrderController::show
 * @see app/Http/Controllers/Api/Admin/OrderController.php:53
 * @route '/api/admin/orders/{orderNumber}'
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
* @see \App\Http\Controllers\Api\Admin\OrderController::show
 * @see app/Http/Controllers/Api/Admin/OrderController.php:53
 * @route '/api/admin/orders/{orderNumber}'
 */
show.get = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\Admin\OrderController::show
 * @see app/Http/Controllers/Api/Admin/OrderController.php:53
 * @route '/api/admin/orders/{orderNumber}'
 */
show.head = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\Admin\OrderController::show
 * @see app/Http/Controllers/Api/Admin/OrderController.php:53
 * @route '/api/admin/orders/{orderNumber}'
 */
    const showForm = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\Admin\OrderController::show
 * @see app/Http/Controllers/Api/Admin/OrderController.php:53
 * @route '/api/admin/orders/{orderNumber}'
 */
        showForm.get = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\Admin\OrderController::show
 * @see app/Http/Controllers/Api/Admin/OrderController.php:53
 * @route '/api/admin/orders/{orderNumber}'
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
/**
* @see \App\Http\Controllers\Api\Admin\OrderController::update
 * @see app/Http/Controllers/Api/Admin/OrderController.php:66
 * @route '/api/admin/orders/{orderNumber}'
 */
export const update = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/api/admin/orders/{orderNumber}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Api\Admin\OrderController::update
 * @see app/Http/Controllers/Api/Admin/OrderController.php:66
 * @route '/api/admin/orders/{orderNumber}'
 */
update.url = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{orderNumber}', parsedArgs.orderNumber.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\Admin\OrderController::update
 * @see app/Http/Controllers/Api/Admin/OrderController.php:66
 * @route '/api/admin/orders/{orderNumber}'
 */
update.patch = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Api\Admin\OrderController::update
 * @see app/Http/Controllers/Api/Admin/OrderController.php:66
 * @route '/api/admin/orders/{orderNumber}'
 */
    const updateForm = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\Admin\OrderController::update
 * @see app/Http/Controllers/Api/Admin/OrderController.php:66
 * @route '/api/admin/orders/{orderNumber}'
 */
        updateForm.patch = (args: { orderNumber: string | number } | [orderNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const OrderController = { index, show, update }

export default OrderController