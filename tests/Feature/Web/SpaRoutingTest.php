<?php

test('/app redirects to the trailing-slash SPA root', function () {
    $this->get('/app')
        ->assertRedirect('/app/');
});

test('/app deep links are redirected into the SPA hash router', function () {
    $this->get('/app/shop')
        ->assertRedirect('/app/#/shop');

    $this->get('/app/account/orders')
        ->assertRedirect('/app/#/account/orders');
});
