<?php

namespace App\Http\Controllers;

use App\Models\FieldworkEntry;
use App\Support\Presenter;
use Inertia\Inertia;
use Inertia\Response;

class FieldworkController extends Controller
{
    public function __invoke(Presenter $presenter): Response
    {
        $entries = FieldworkEntry::query()->ordered()->get();

        return Inertia::render('Fieldwork', [
            'entries' => $entries->map(fn (FieldworkEntry $entry) => $presenter->fieldwork($entry))->all(),
            'disciplines' => $entries->pluck('discipline')->unique()->values()->all(),
        ]);
    }
}
