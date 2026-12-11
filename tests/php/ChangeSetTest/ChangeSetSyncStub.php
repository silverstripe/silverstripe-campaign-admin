<?php
namespace SilverStripe\CampaignAdmin\Tests\ChangeSetTest;

use SilverStripe\Dev\TestOnly;
use SilverStripe\CampaignAdmin\ChangeSet;

class ChangeSetSyncStub extends ChangeSet implements TestOnly
{
    public $isSyncCalled = false;

    public function isSynced()
    {
        $this->isSyncCalled = true;
    }
}
