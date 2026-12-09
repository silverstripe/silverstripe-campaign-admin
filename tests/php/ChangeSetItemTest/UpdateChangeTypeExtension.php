<?php

namespace SilverStripe\CampaignAdmin\Tests\ChangeSetItemTest;

use SilverStripe\CampaignAdmin\ChangeSetItem;
use SilverStripe\Core\Extension;
use SilverStripe\Dev\TestOnly;

/**
 * Overrides the change type of ChangeSetItem when a replacement type is set.
 *
 * @extends Extension<ChangeSetItem>
 */
class UpdateChangeTypeExtension extends Extension implements TestOnly
{
    public static ?string $replacementType = null;

    protected function updateChangeType(string &$type, $draftVersion, $liveVersion): void
    {
        if (static::$replacementType !== null) {
            $type = static::$replacementType;
        }
    }
}
