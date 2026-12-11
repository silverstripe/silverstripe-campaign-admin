<?php

namespace SilverStripe\CampaignAdmin\Tests\Extensions;

use SilverStripe\Admin\Forms\UsedOnTable;
use SilverStripe\CampaignAdmin\ChangeSetItem;
use SilverStripe\Dev\SapphireTest;

class UsedOnTableExtensionTest extends SapphireTest
{
    public function testUpdateUsageExcludedClasses(): void
    {
        $excludedClasses = [];
        UsedOnTable::create('UsedOn')->extend('updateUsageExcludedClasses', $excludedClasses);
        $this->assertContains(ChangeSetItem::class, $excludedClasses);
    }
}
