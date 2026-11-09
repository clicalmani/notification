<?php

declare(strict_types=1);

use Clicalmani\Core\Events\CoreEventDispatcher;
use Clicalmani\Core\Maker\Application;
use Clicalmani\Core\Providers\ContainerServiceProvider;

require_once dirname(__DIR__) . '/vendor/autoload.php';

// Convention Tonka : Response n'écrit pas sur stdout et ne ferme pas les buffers PHPUnit.
define('TEST_ENV', true);

// Les helpers du framework (app(), event(), config(), logger(), ...) ne sont pas
// chargés par l'autoload PSR-4.
require_once dirname(__DIR__) . '/vendor/clicalmani/foundation/src/helpers.php';

// Racine applicative des tests : aucun kernel HTTP ni console n'est démarré.
$app = Application::getInstance(__DIR__);

// Dispatch d'événements minimal : la facilitation Event et le helper event()
// partagent le même CoreEventDispatcher. Aucun listener applicatif n'est découvert.
$app->addService(
    CoreEventDispatcher::class,
    CoreEventDispatcher::class,
    static function ($config): void {
        $config->args([[]]);
    },
    ['events.discovery', CoreEventDispatcher::class],
);

// Conteneur DI cœur (config, logger, database, ...). Les services doivent être
// enregistrés avant ce boot : registerCoreContainerServices() fige la liste des
// services au chargement de services.php.
(new ContainerServiceProvider)->boot();
