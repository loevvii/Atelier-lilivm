import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/about'
 */
const Controller535fd093ca1d5254af5dc12ac208e8d5 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller535fd093ca1d5254af5dc12ac208e8d5.url(options),
    method: 'get',
})

Controller535fd093ca1d5254af5dc12ac208e8d5.definition = {
    methods: ["get","head"],
    url: '/about',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/about'
 */
Controller535fd093ca1d5254af5dc12ac208e8d5.url = (options?: RouteQueryOptions) => {
    return Controller535fd093ca1d5254af5dc12ac208e8d5.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/about'
 */
Controller535fd093ca1d5254af5dc12ac208e8d5.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller535fd093ca1d5254af5dc12ac208e8d5.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/about'
 */
Controller535fd093ca1d5254af5dc12ac208e8d5.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller535fd093ca1d5254af5dc12ac208e8d5.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/about'
 */
    const Controller535fd093ca1d5254af5dc12ac208e8d5Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller535fd093ca1d5254af5dc12ac208e8d5.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/about'
 */
        Controller535fd093ca1d5254af5dc12ac208e8d5Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller535fd093ca1d5254af5dc12ac208e8d5.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/about'
 */
        Controller535fd093ca1d5254af5dc12ac208e8d5Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller535fd093ca1d5254af5dc12ac208e8d5.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller535fd093ca1d5254af5dc12ac208e8d5.form = Controller535fd093ca1d5254af5dc12ac208e8d5Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/contact'
 */
const Controller36402f3b102b68b92616e946647e00cf = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller36402f3b102b68b92616e946647e00cf.url(options),
    method: 'get',
})

Controller36402f3b102b68b92616e946647e00cf.definition = {
    methods: ["get","head"],
    url: '/contact',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/contact'
 */
Controller36402f3b102b68b92616e946647e00cf.url = (options?: RouteQueryOptions) => {
    return Controller36402f3b102b68b92616e946647e00cf.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/contact'
 */
Controller36402f3b102b68b92616e946647e00cf.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller36402f3b102b68b92616e946647e00cf.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/contact'
 */
Controller36402f3b102b68b92616e946647e00cf.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller36402f3b102b68b92616e946647e00cf.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/contact'
 */
    const Controller36402f3b102b68b92616e946647e00cfForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller36402f3b102b68b92616e946647e00cf.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/contact'
 */
        Controller36402f3b102b68b92616e946647e00cfForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller36402f3b102b68b92616e946647e00cf.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/contact'
 */
        Controller36402f3b102b68b92616e946647e00cfForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller36402f3b102b68b92616e946647e00cf.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller36402f3b102b68b92616e946647e00cf.form = Controller36402f3b102b68b92616e946647e00cfForm
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/faq'
 */
const Controller92f1f176050b935721bc0098427f55ed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller92f1f176050b935721bc0098427f55ed.url(options),
    method: 'get',
})

Controller92f1f176050b935721bc0098427f55ed.definition = {
    methods: ["get","head"],
    url: '/faq',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/faq'
 */
Controller92f1f176050b935721bc0098427f55ed.url = (options?: RouteQueryOptions) => {
    return Controller92f1f176050b935721bc0098427f55ed.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/faq'
 */
Controller92f1f176050b935721bc0098427f55ed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller92f1f176050b935721bc0098427f55ed.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/faq'
 */
Controller92f1f176050b935721bc0098427f55ed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller92f1f176050b935721bc0098427f55ed.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/faq'
 */
    const Controller92f1f176050b935721bc0098427f55edForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller92f1f176050b935721bc0098427f55ed.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/faq'
 */
        Controller92f1f176050b935721bc0098427f55edForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller92f1f176050b935721bc0098427f55ed.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/faq'
 */
        Controller92f1f176050b935721bc0098427f55edForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller92f1f176050b935721bc0098427f55ed.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller92f1f176050b935721bc0098427f55ed.form = Controller92f1f176050b935721bc0098427f55edForm
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/cart'
 */
const Controller6e2074bc2918e1f17afed4c7e123a500 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller6e2074bc2918e1f17afed4c7e123a500.url(options),
    method: 'get',
})

Controller6e2074bc2918e1f17afed4c7e123a500.definition = {
    methods: ["get","head"],
    url: '/cart',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/cart'
 */
Controller6e2074bc2918e1f17afed4c7e123a500.url = (options?: RouteQueryOptions) => {
    return Controller6e2074bc2918e1f17afed4c7e123a500.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/cart'
 */
Controller6e2074bc2918e1f17afed4c7e123a500.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller6e2074bc2918e1f17afed4c7e123a500.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/cart'
 */
Controller6e2074bc2918e1f17afed4c7e123a500.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller6e2074bc2918e1f17afed4c7e123a500.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/cart'
 */
    const Controller6e2074bc2918e1f17afed4c7e123a500Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller6e2074bc2918e1f17afed4c7e123a500.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/cart'
 */
        Controller6e2074bc2918e1f17afed4c7e123a500Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller6e2074bc2918e1f17afed4c7e123a500.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/cart'
 */
        Controller6e2074bc2918e1f17afed4c7e123a500Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller6e2074bc2918e1f17afed4c7e123a500.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller6e2074bc2918e1f17afed4c7e123a500.form = Controller6e2074bc2918e1f17afed4c7e123a500Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/checkout'
 */
const Controllerb0865280fc1c3c30fcd843733991a0a8 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllerb0865280fc1c3c30fcd843733991a0a8.url(options),
    method: 'get',
})

Controllerb0865280fc1c3c30fcd843733991a0a8.definition = {
    methods: ["get","head"],
    url: '/checkout',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/checkout'
 */
Controllerb0865280fc1c3c30fcd843733991a0a8.url = (options?: RouteQueryOptions) => {
    return Controllerb0865280fc1c3c30fcd843733991a0a8.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/checkout'
 */
Controllerb0865280fc1c3c30fcd843733991a0a8.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllerb0865280fc1c3c30fcd843733991a0a8.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/checkout'
 */
Controllerb0865280fc1c3c30fcd843733991a0a8.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controllerb0865280fc1c3c30fcd843733991a0a8.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/checkout'
 */
    const Controllerb0865280fc1c3c30fcd843733991a0a8Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controllerb0865280fc1c3c30fcd843733991a0a8.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/checkout'
 */
        Controllerb0865280fc1c3c30fcd843733991a0a8Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllerb0865280fc1c3c30fcd843733991a0a8.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/checkout'
 */
        Controllerb0865280fc1c3c30fcd843733991a0a8Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllerb0865280fc1c3c30fcd843733991a0a8.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controllerb0865280fc1c3c30fcd843733991a0a8.form = Controllerb0865280fc1c3c30fcd843733991a0a8Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/order-confirmation'
 */
const Controllerb12f649cd2164c0fa625a94351a71a9a = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllerb12f649cd2164c0fa625a94351a71a9a.url(options),
    method: 'get',
})

Controllerb12f649cd2164c0fa625a94351a71a9a.definition = {
    methods: ["get","head"],
    url: '/order-confirmation',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/order-confirmation'
 */
Controllerb12f649cd2164c0fa625a94351a71a9a.url = (options?: RouteQueryOptions) => {
    return Controllerb12f649cd2164c0fa625a94351a71a9a.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/order-confirmation'
 */
Controllerb12f649cd2164c0fa625a94351a71a9a.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllerb12f649cd2164c0fa625a94351a71a9a.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/order-confirmation'
 */
Controllerb12f649cd2164c0fa625a94351a71a9a.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controllerb12f649cd2164c0fa625a94351a71a9a.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/order-confirmation'
 */
    const Controllerb12f649cd2164c0fa625a94351a71a9aForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controllerb12f649cd2164c0fa625a94351a71a9a.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/order-confirmation'
 */
        Controllerb12f649cd2164c0fa625a94351a71a9aForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllerb12f649cd2164c0fa625a94351a71a9a.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/order-confirmation'
 */
        Controllerb12f649cd2164c0fa625a94351a71a9aForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllerb12f649cd2164c0fa625a94351a71a9a.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controllerb12f649cd2164c0fa625a94351a71a9a.form = Controllerb12f649cd2164c0fa625a94351a71a9aForm
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/login'
 */
const Controller69e317f0185a964fc20f2b3cb4cacac1 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller69e317f0185a964fc20f2b3cb4cacac1.url(options),
    method: 'get',
})

Controller69e317f0185a964fc20f2b3cb4cacac1.definition = {
    methods: ["get","head"],
    url: '/account/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/login'
 */
Controller69e317f0185a964fc20f2b3cb4cacac1.url = (options?: RouteQueryOptions) => {
    return Controller69e317f0185a964fc20f2b3cb4cacac1.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/login'
 */
Controller69e317f0185a964fc20f2b3cb4cacac1.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller69e317f0185a964fc20f2b3cb4cacac1.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/login'
 */
Controller69e317f0185a964fc20f2b3cb4cacac1.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller69e317f0185a964fc20f2b3cb4cacac1.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/login'
 */
    const Controller69e317f0185a964fc20f2b3cb4cacac1Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller69e317f0185a964fc20f2b3cb4cacac1.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/login'
 */
        Controller69e317f0185a964fc20f2b3cb4cacac1Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller69e317f0185a964fc20f2b3cb4cacac1.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/login'
 */
        Controller69e317f0185a964fc20f2b3cb4cacac1Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller69e317f0185a964fc20f2b3cb4cacac1.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller69e317f0185a964fc20f2b3cb4cacac1.form = Controller69e317f0185a964fc20f2b3cb4cacac1Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/register'
 */
const Controller2d58e54d6a658d9938978e127e71dc40 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller2d58e54d6a658d9938978e127e71dc40.url(options),
    method: 'get',
})

Controller2d58e54d6a658d9938978e127e71dc40.definition = {
    methods: ["get","head"],
    url: '/account/register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/register'
 */
Controller2d58e54d6a658d9938978e127e71dc40.url = (options?: RouteQueryOptions) => {
    return Controller2d58e54d6a658d9938978e127e71dc40.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/register'
 */
Controller2d58e54d6a658d9938978e127e71dc40.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller2d58e54d6a658d9938978e127e71dc40.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/register'
 */
Controller2d58e54d6a658d9938978e127e71dc40.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller2d58e54d6a658d9938978e127e71dc40.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/register'
 */
    const Controller2d58e54d6a658d9938978e127e71dc40Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller2d58e54d6a658d9938978e127e71dc40.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/register'
 */
        Controller2d58e54d6a658d9938978e127e71dc40Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller2d58e54d6a658d9938978e127e71dc40.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/register'
 */
        Controller2d58e54d6a658d9938978e127e71dc40Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller2d58e54d6a658d9938978e127e71dc40.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller2d58e54d6a658d9938978e127e71dc40.form = Controller2d58e54d6a658d9938978e127e71dc40Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account'
 */
const Controller510f52c4102bebd37c0d8d2bd0bda989 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller510f52c4102bebd37c0d8d2bd0bda989.url(options),
    method: 'get',
})

Controller510f52c4102bebd37c0d8d2bd0bda989.definition = {
    methods: ["get","head"],
    url: '/account',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account'
 */
Controller510f52c4102bebd37c0d8d2bd0bda989.url = (options?: RouteQueryOptions) => {
    return Controller510f52c4102bebd37c0d8d2bd0bda989.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account'
 */
Controller510f52c4102bebd37c0d8d2bd0bda989.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller510f52c4102bebd37c0d8d2bd0bda989.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account'
 */
Controller510f52c4102bebd37c0d8d2bd0bda989.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller510f52c4102bebd37c0d8d2bd0bda989.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account'
 */
    const Controller510f52c4102bebd37c0d8d2bd0bda989Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller510f52c4102bebd37c0d8d2bd0bda989.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account'
 */
        Controller510f52c4102bebd37c0d8d2bd0bda989Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller510f52c4102bebd37c0d8d2bd0bda989.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account'
 */
        Controller510f52c4102bebd37c0d8d2bd0bda989Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller510f52c4102bebd37c0d8d2bd0bda989.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller510f52c4102bebd37c0d8d2bd0bda989.form = Controller510f52c4102bebd37c0d8d2bd0bda989Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/orders'
 */
const Controller7d76f0e651a2f9724e0c07ae85c00f94 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller7d76f0e651a2f9724e0c07ae85c00f94.url(options),
    method: 'get',
})

Controller7d76f0e651a2f9724e0c07ae85c00f94.definition = {
    methods: ["get","head"],
    url: '/account/orders',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/orders'
 */
Controller7d76f0e651a2f9724e0c07ae85c00f94.url = (options?: RouteQueryOptions) => {
    return Controller7d76f0e651a2f9724e0c07ae85c00f94.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/orders'
 */
Controller7d76f0e651a2f9724e0c07ae85c00f94.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller7d76f0e651a2f9724e0c07ae85c00f94.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/orders'
 */
Controller7d76f0e651a2f9724e0c07ae85c00f94.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller7d76f0e651a2f9724e0c07ae85c00f94.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/orders'
 */
    const Controller7d76f0e651a2f9724e0c07ae85c00f94Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller7d76f0e651a2f9724e0c07ae85c00f94.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/orders'
 */
        Controller7d76f0e651a2f9724e0c07ae85c00f94Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller7d76f0e651a2f9724e0c07ae85c00f94.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/orders'
 */
        Controller7d76f0e651a2f9724e0c07ae85c00f94Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller7d76f0e651a2f9724e0c07ae85c00f94.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller7d76f0e651a2f9724e0c07ae85c00f94.form = Controller7d76f0e651a2f9724e0c07ae85c00f94Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/details'
 */
const Controller6854f76513f4228482eac96104894c84 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller6854f76513f4228482eac96104894c84.url(options),
    method: 'get',
})

Controller6854f76513f4228482eac96104894c84.definition = {
    methods: ["get","head"],
    url: '/account/details',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/details'
 */
Controller6854f76513f4228482eac96104894c84.url = (options?: RouteQueryOptions) => {
    return Controller6854f76513f4228482eac96104894c84.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/details'
 */
Controller6854f76513f4228482eac96104894c84.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller6854f76513f4228482eac96104894c84.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/details'
 */
Controller6854f76513f4228482eac96104894c84.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller6854f76513f4228482eac96104894c84.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/details'
 */
    const Controller6854f76513f4228482eac96104894c84Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller6854f76513f4228482eac96104894c84.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/details'
 */
        Controller6854f76513f4228482eac96104894c84Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller6854f76513f4228482eac96104894c84.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/account/details'
 */
        Controller6854f76513f4228482eac96104894c84Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller6854f76513f4228482eac96104894c84.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller6854f76513f4228482eac96104894c84.form = Controller6854f76513f4228482eac96104894c84Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/orders'
 */
const Controller46d571d7fe903e8a2eecb1a2ccbb23f8 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller46d571d7fe903e8a2eecb1a2ccbb23f8.url(options),
    method: 'get',
})

Controller46d571d7fe903e8a2eecb1a2ccbb23f8.definition = {
    methods: ["get","head"],
    url: '/orders',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/orders'
 */
Controller46d571d7fe903e8a2eecb1a2ccbb23f8.url = (options?: RouteQueryOptions) => {
    return Controller46d571d7fe903e8a2eecb1a2ccbb23f8.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/orders'
 */
Controller46d571d7fe903e8a2eecb1a2ccbb23f8.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller46d571d7fe903e8a2eecb1a2ccbb23f8.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/orders'
 */
Controller46d571d7fe903e8a2eecb1a2ccbb23f8.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller46d571d7fe903e8a2eecb1a2ccbb23f8.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/orders'
 */
    const Controller46d571d7fe903e8a2eecb1a2ccbb23f8Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller46d571d7fe903e8a2eecb1a2ccbb23f8.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/orders'
 */
        Controller46d571d7fe903e8a2eecb1a2ccbb23f8Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller46d571d7fe903e8a2eecb1a2ccbb23f8.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/orders'
 */
        Controller46d571d7fe903e8a2eecb1a2ccbb23f8Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller46d571d7fe903e8a2eecb1a2ccbb23f8.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller46d571d7fe903e8a2eecb1a2ccbb23f8.form = Controller46d571d7fe903e8a2eecb1a2ccbb23f8Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
const Controller42a740574ecbfbac32f8cc353fc32db9 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller42a740574ecbfbac32f8cc353fc32db9.url(options),
    method: 'get',
})

Controller42a740574ecbfbac32f8cc353fc32db9.definition = {
    methods: ["get","head"],
    url: '/dashboard',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
Controller42a740574ecbfbac32f8cc353fc32db9.url = (options?: RouteQueryOptions) => {
    return Controller42a740574ecbfbac32f8cc353fc32db9.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
Controller42a740574ecbfbac32f8cc353fc32db9.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controller42a740574ecbfbac32f8cc353fc32db9.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
Controller42a740574ecbfbac32f8cc353fc32db9.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controller42a740574ecbfbac32f8cc353fc32db9.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
    const Controller42a740574ecbfbac32f8cc353fc32db9Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controller42a740574ecbfbac32f8cc353fc32db9.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
        Controller42a740574ecbfbac32f8cc353fc32db9Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller42a740574ecbfbac32f8cc353fc32db9.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/dashboard'
 */
        Controller42a740574ecbfbac32f8cc353fc32db9Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controller42a740574ecbfbac32f8cc353fc32db9.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controller42a740574ecbfbac32f8cc353fc32db9.form = Controller42a740574ecbfbac32f8cc353fc32db9Form
    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
const Controllere19ee86e9cf603ce1a59a1ec5d21dec5 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url(options),
    method: 'get',
})

Controllere19ee86e9cf603ce1a59a1ec5d21dec5.definition = {
    methods: ["get","head"],
    url: '/settings/appearance',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url = (options?: RouteQueryOptions) => {
    return Controllere19ee86e9cf603ce1a59a1ec5d21dec5.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
Controllere19ee86e9cf603ce1a59a1ec5d21dec5.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url(options),
    method: 'get',
})
/**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
Controllere19ee86e9cf603ce1a59a1ec5d21dec5.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url(options),
    method: 'head',
})

    /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
    const Controllere19ee86e9cf603ce1a59a1ec5d21dec5Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url(options),
        method: 'get',
    })

            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
        Controllere19ee86e9cf603ce1a59a1ec5d21dec5Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url(options),
            method: 'get',
        })
            /**
* @see \Inertia\Controller::__invoke
 * @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
 * @route '/settings/appearance'
 */
        Controllere19ee86e9cf603ce1a59a1ec5d21dec5Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: Controllere19ee86e9cf603ce1a59a1ec5d21dec5.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    Controllere19ee86e9cf603ce1a59a1ec5d21dec5.form = Controllere19ee86e9cf603ce1a59a1ec5d21dec5Form

/**
* Multiple routes resolve to \Inertia\Controller::Controller, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `Controller['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
const Controller = {
    '/about': Controller535fd093ca1d5254af5dc12ac208e8d5,
    '/contact': Controller36402f3b102b68b92616e946647e00cf,
    '/faq': Controller92f1f176050b935721bc0098427f55ed,
    '/cart': Controller6e2074bc2918e1f17afed4c7e123a500,
    '/checkout': Controllerb0865280fc1c3c30fcd843733991a0a8,
    '/order-confirmation': Controllerb12f649cd2164c0fa625a94351a71a9a,
    '/account/login': Controller69e317f0185a964fc20f2b3cb4cacac1,
    '/account/register': Controller2d58e54d6a658d9938978e127e71dc40,
    '/account': Controller510f52c4102bebd37c0d8d2bd0bda989,
    '/account/orders': Controller7d76f0e651a2f9724e0c07ae85c00f94,
    '/account/details': Controller6854f76513f4228482eac96104894c84,
    '/orders': Controller46d571d7fe903e8a2eecb1a2ccbb23f8,
    '/dashboard': Controller42a740574ecbfbac32f8cc353fc32db9,
    '/settings/appearance': Controllere19ee86e9cf603ce1a59a1ec5d21dec5,
}

export default Controller