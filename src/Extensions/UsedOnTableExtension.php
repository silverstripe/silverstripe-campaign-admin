<?php

namespace SilverStripe\CampaignAdmin\Extensions;

use SilverStripe\Admin\Forms\UsedOnTable;
use SilverStripe\CampaignAdmin\ChangeSetItem;
use SilverStripe\Core\Extension;

/**
 * @extends Extension<UsedOnTable>
 */
class UsedOnTableExtension extends Extension
{
    /**
     * Excludes change set items from the "used on" table.
     */
    protected function updateUsageExcludedClasses(array &$excludedClasses): void
    {
        $excludedClasses[] = ChangeSetItem::class;
    }
}
