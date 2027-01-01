<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{
    protected $fillable = [
        'name', 'organisation', 'email', 'phone', 'project_type',
        'service_interest', 'location', 'message', 'status', 'source_page', 'ip_address',
    ];

    public const PROJECT_TYPES = [
        'Mine surveying & grade control',
        'Topographic / engineering survey',
        'Boundary, subdivision or land division',
        'GIS, drone or 3D terrain modelling',
        'Building plans, drawings or BOQ',
        'Survey equipment hire',
        'Something else',
    ];

    public function scopeNewest(Builder $query): Builder
    {
        return $query->orderByDesc('created_at');
    }
}
