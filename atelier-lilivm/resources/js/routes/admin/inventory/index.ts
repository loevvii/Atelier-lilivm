import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Web\Admin\InventoryController::index
 * @see app/Http/Controllers/Web/Admin/InventoryController.php:15
 * @route '/admin/inventory'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/inventory',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Web\Admin\InventoryController::index
 * @see app/Http/Controllers/Web/Admin/InventoryController.php:15
 * @route '/admin/inventory'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Web\Admin\InventoryController::index
 * @see app/Http/Controllers/Web/Admin/InventoryController.php:15
 * @route '/admin/inventory'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Web\Admin\InventoryController::index
 * @see app/Http/Controllers/Web/Admin/InventoryController.php:15
 * @route '/admin/inventory'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Web\Admin\InventoryController::index
 * @see app/Http/Controllers/Web/Admin/InventoryController.php:15
 * @route '/admin/inventory'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Web\Admin\InventoryController::index
 * @see app/Http/Controllers/Web/Admin/InventoryController.php:15
 * @route '/admin/inventory'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Web\Admin\InventoryController::index
 * @see app/Http/Controllers/Web/Admin/InventoryController.php:15
 * @route '/admin/inventory'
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
const inventory = {
    index: Object.assign(index, index),
}

export default inventory