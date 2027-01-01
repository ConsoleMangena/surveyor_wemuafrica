<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class EquipmentItem extends Model
{
    protected $fillable = [
        'name', 'category', 'blurb', 'details',
        'with_operator_possible', 'is_available', 'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'details' => 'array',
            'with_operator_possible' => 'boolean',
            'is_available' => 'boolean',
        ];
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order');
    }
}
