<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('title');
            $table->string('category');
            $table->string('icon')->default('instrument');
            $table->string('summary', 400);
            $table->text('intro');
            $table->json('deliverables');
            $table->json('applications')->nullable();
            $table->string('photo')->nullable();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->boolean('is_featured')->default(true);
            $table->timestamps();
        });

        Schema::create('fieldwork_entries', function (Blueprint $table) {
            $table->id();
            $table->string('photo')->unique();
            $table->string('title');
            $table->string('caption', 300);
            $table->string('discipline');
            $table->string('setting')->nullable();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('equipment_items', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('category');
            $table->string('blurb', 300);
            $table->json('details');
            $table->boolean('with_operator_possible')->default(true);
            $table->boolean('is_available')->default(true);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('faqs', function (Blueprint $table) {
            $table->id();
            $table->string('question');
            $table->text('answer');
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('enquiries', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('organisation')->nullable();
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->string('project_type');
            $table->string('service_interest')->nullable();
            $table->string('location')->nullable();
            $table->text('message');
            $table->string('status')->default('new');
            $table->string('source_page')->nullable();
            $table->ipAddress('ip_address')->nullable();
            $table->timestamps();

            $table->index(['status', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('enquiries');
        Schema::dropIfExists('faqs');
        Schema::dropIfExists('equipment_items');
        Schema::dropIfExists('fieldwork_entries');
        Schema::dropIfExists('services');
    }
};
