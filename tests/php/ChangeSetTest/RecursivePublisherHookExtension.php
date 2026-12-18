<?php

namespace SilverStripe\CampaignAdmin\Tests\ChangeSetTest;

use SilverStripe\Core\Extension;
use SilverStripe\Dev\TestOnly;
use SilverStripe\ORM\DataObject;
use SilverStripe\Versioned\RecursivePublisher;

/**
 * Records calls to the RecursivePublisher extension hooks.
 *
 * @extends Extension<RecursivePublisher>
 */
class RecursivePublisherHookExtension extends Extension implements TestOnly
{
    public static array $calls = [];

    protected function updateChangeType(
        string &$type,
        $draftVersion,
        $liveVersion,
        string $class,
        int $id,
        bool $isRoot
    ): void {
        static::$calls[] = 'updateChangeType';
    }

    protected function onAfterPublishRecords(DataObject $root, array $changes): void
    {
        static::$calls[] = 'onAfterPublishRecords';
    }
}
