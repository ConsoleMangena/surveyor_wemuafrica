<?php

namespace Database\Seeders;

use App\Models\FieldworkEntry;
use Illuminate\Database\Seeder;

/**
 * The fieldwork log is built from the brand's own photographs. Filenames match
 * the responsive derivatives produced by scripts/prepare-images.py.
 */
class FieldworkSeeder extends Seeder
{
    public function run(): void
    {
        $entries = [
            [
                'photo' => 'underground-surveyor-portrait',
                'title' => 'Kitted up before the round',
                'caption' => 'Cap lamp, PPE and a check of the previous shift marks before heading in.',
                'discipline' => 'Mine surveying',
                'setting' => 'Underground access',
                'sort_order' => 1,
            ],
            [
                'photo' => 'surveyor-total-station-operation',
                'title' => 'Taking the shot',
                'caption' => 'Observing on a development face: the shot that decides tomorrow\'s direction.',
                'discipline' => 'Mine surveying',
                'setting' => 'Development end',
                'sort_order' => 2,
            ],
            [
                'photo' => 'total-station-field-book',
                'title' => 'Recorded as observed',
                'caption' => 'Angles, distances, instrument height and remarks, logged before leaving the station.',
                'discipline' => 'Total station',
                'setting' => 'Field book',
                'sort_order' => 3,
            ],
            [
                'photo' => 'survey-marks-rock-face',
                'title' => 'Marks the crew can hold',
                'caption' => 'Painted references on the face so the operator knows exactly where the design sits.',
                'discipline' => 'Grade control',
                'setting' => 'Stope face',
                'sort_order' => 4,
            ],
            [
                'photo' => 'grade-control-face-mark',
                'title' => 'Grade control reference',
                'caption' => 'Development reference pegged and endorsed against the design line.',
                'discipline' => 'Grade control',
                'setting' => 'Development face',
                'sort_order' => 5,
            ],
            [
                'photo' => 'development-drift-lighting',
                'title' => 'Drift surveyed to plan',
                'caption' => 'Line and grade checked through a development drift after the blast.',
                'discipline' => 'Mine surveying',
                'setting' => 'Development drift',
                'sort_order' => 6,
            ],
            [
                'photo' => 'underground-tunnel-service-cables',
                'title' => 'Services against the centre line',
                'caption' => 'Trailing cables and pipes picked up so the drive is drawn as it is, not as it was planned.',
                'discipline' => 'Mine surveying',
                'setting' => 'Haulage drive',
                'sort_order' => 7,
            ],
            [
                'photo' => 'underground-chamber-lighting',
                'title' => 'Intersection pick-up',
                'caption' => 'Chamber and intersection survey that feeds the monthly volume reconciliation.',
                'discipline' => 'Mine surveying',
                'setting' => 'Chamber',
                'sort_order' => 8,
            ],
            [
                'photo' => 'ladderway-access-tunnel',
                'title' => 'Ladderway and raise',
                'caption' => 'Access way picked up through the raise for the level plan and ventilation record.',
                'discipline' => 'Mine surveying',
                'setting' => 'Raise access',
                'sort_order' => 9,
            ],
            [
                'photo' => 'load-haul-dumper-underground',
                'title' => 'Loader on the level',
                'caption' => 'Equipment positions noted where they block sight lines and access.',
                'discipline' => 'Mine surveying',
                'setting' => 'Production level',
                'sort_order' => 10,
            ],
            [
                'photo' => 'loading-equipment-underground',
                'title' => 'Working the face',
                'caption' => 'Production loading underway at a blasted face between survey rounds.',
                'discipline' => 'Mine surveying',
                'setting' => 'Production face',
                'sort_order' => 11,
            ],
            [
                'photo' => 'mine-safety-signage',
                'title' => 'Site rules come first',
                'caption' => 'Lamp and PPE notices at the crosscut. Survey work waits until the site is compliant.',
                'discipline' => 'Safety',
                'setting' => 'Crosscut',
                'sort_order' => 12,
            ],
            [
                'photo' => 'stope-face-safety-sign',
                'title' => 'No short cuts underground',
                'caption' => 'Every pick-up is done with the mine\'s safety officer and crew aware of where we are.',
                'discipline' => 'Safety',
                'setting' => 'Stope face',
                'sort_order' => 13,
            ],
        ];

        foreach ($entries as $entry) {
            FieldworkEntry::updateOrCreate(['photo' => $entry['photo']], $entry);
        }
    }
}
