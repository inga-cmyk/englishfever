<?php
return [
    'driver' => 'sqlite',
    'mysql' => ['host' => 'localhost', 'name' => '', 'user' => '', 'pass' => ''],
    'sqlite' => __DIR__ . '/../var/ef.sqlite',
    'timezone' => 'Europe/Riga',
    'sso_secret' => 'local-dev-secret-local-dev-secret-local-dev-secret-0000',
    'wp_login_url' => '/sso-demo.php',
    'site_name' => 'English Fever',
    'privacy_url' => '#',
    'contact_email' => '', 'site_url' => 'http://127.0.0.1:8099/', 'dashboard_url' => 'http://127.0.0.1:8099/dashboard-demo/', 'register_url' => 'https://example.com/register/',
    'debug' => true,
    // the test teachers are admins on the dev server (admin-only pages since 14 December); security_test keeps its own non-admin teachers
    'admin_wp_ids' => [9001, 9101, 9103, 9206, 9207, 9301, 9400, 9601],
    // the learning study is always on (5 November 2026)
];
