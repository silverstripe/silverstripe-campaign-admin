<?php

namespace SilverStripe\CampaignAdmin\Extensions;

use SilverStripe\CampaignAdmin\ChangeSet;
use SilverStripe\CampaignAdmin\ChangeSetItem;
use SilverStripe\Core\Extension;
use SilverStripe\ORM\DataObject;
use SilverStripe\Versioned\Versioned;

/**
 * Removes archived records from any campaigns (change sets) they belong to.
 *
 * @extends Extension<DataObject&Versioned>
 */
class ArchiveExtension extends Extension
{
    /**
     * Called by Versioned::doArchive() before the record is archived.
     */
    protected function onBeforeArchive(Versioned $versionedExtension): void
    {
        $changeSetIDs = [];

        // Remove all ChangeSetItems matching this record
        foreach (ChangeSetItem::get_for_object($this->getOwner()) as $changeSetItem) {
            $changeSetIDs[$changeSetItem->ChangeSetID] = $changeSetItem->ChangeSetID;
            $changeSetItem->delete();
        }

        // Sync all affected changesets
        if ($changeSetIDs) {
            foreach (ChangeSet::get()->byIDs($changeSetIDs) as $changeSet) {
                $changeSet->sync();
            }
        }
    }
}
