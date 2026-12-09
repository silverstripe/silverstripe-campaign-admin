<?php

namespace SilverStripe\CampaignAdmin\Tests\Extensions;

use SilverStripe\CampaignAdmin\ChangeSet;
use SilverStripe\CampaignAdmin\Tests\Extensions\ArchiveExtensionTest\TestObject;
use SilverStripe\Dev\SapphireTest;
use SilverStripe\Model\List\ArrayList;

class ArchiveExtensionTest extends SapphireTest
{
    protected static $fixture_file = 'ArchiveExtensionTest.yml';

    protected static $extra_dataobjects = [
        TestObject::class,
    ];

    public function testArchiveRemovesRecordFromChangeSets(): void
    {
        $this->logInWithPermission('ADMIN');
        $page1 = $this->objFromFixture(TestObject::class, 'page1');
        $page2 = $this->objFromFixture(TestObject::class, 'page2');
        $page2a = $this->objFromFixture(TestObject::class, 'page2a');
        $page3 = $this->objFromFixture(TestObject::class, 'page3');

        // "cs1" will contain 4 items (1 and 2 explicit, 2a and 2b implicit)
        $cs1 = new ChangeSet();
        $cs1->write();
        $cs1->addObject($page1);
        $cs1->addObject($page2);
        $this->assertSame(['Page 1', 'Page 2', 'Page 2a', 'Page 2b'], $this->getChangeTitles($cs1));

        // "cs2" adds 2, 2a, and 3, but will include 2a explicitly
        $cs2 = new ChangeSet();
        $cs2->write();
        $cs2->addObject($page2);
        $cs2->addObject($page2a);
        $cs2->addObject($page3);
        $this->assertSame(['Page 2', 'Page 2a', 'Page 2b', 'Page 3'], $this->getChangeTitles($cs2));

        // "cs1" will now contain 3 items, but "cs2" is unchanged
        $page1->doArchive();
        $this->assertSame(['Page 2', 'Page 2a', 'Page 2b'], $this->getChangeTitles($cs1));
        $this->assertSame(['Page 2', 'Page 2a', 'Page 2b', 'Page 3'], $this->getChangeTitles($cs2));

        // Will remove all remaining changes from "cs1"
        $page2->doArchive();
        $this->assertSame([], $this->getChangeTitles($cs1));

        // 2a was added explicitly, so isn't automatically removed from "cs2"
        $this->assertSame(['Page 2a', 'Page 3'], $this->getChangeTitles($cs2));
    }

    private function getChangeTitles(ChangeSet $changeSet): array
    {
        return ArrayList::create($changeSet->Changes()->toArray())
            ->sort('Title')
            ->column('Title');
    }
}
