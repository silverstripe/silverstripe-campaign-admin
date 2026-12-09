<?php

namespace SilverStripe\CampaignAdmin\Tests\Extensions\ArchiveExtensionTest;

use SilverStripe\Dev\TestOnly;
use SilverStripe\ORM\DataObject;
use SilverStripe\ORM\Hierarchy\Hierarchy;
use SilverStripe\Versioned\Versioned;

/**
 * @mixin Versioned
 * @mixin Hierarchy
 */
class TestObject extends DataObject implements TestOnly
{
    private static $table_name = 'ArchiveExtensionTest_TestObject';

    private static $db = [
        'Title' => 'Varchar',
    ];

    private static $extensions = [
        Versioned::class,
        Hierarchy::class,
    ];

    private static $owns = [
        'AllChildren',
    ];
}
