<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('vehicles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->cascadeOnDelete();
            $table->string('name', 120);
            $table->string('brand', 60)->index();
            $table->unsignedSmallInteger('year')->index();
            $table->unsignedInteger('km')->default(0);
            $table->string('fuel', 20)->default('Petrol');
            $table->string('location', 60)->nullable();
            $table->decimal('price', 12, 2)->default(0);
            $table->decimal('down_payment', 12, 2)->nullable();
            $table->decimal('interest_rate', 5, 2)->default(0);
            $table->unsignedSmallInteger('tenure_months')->default(36);
            $table->text('description')->nullable();
            $table->string('image')->nullable();
            $table->string('status', 20)->default('active')->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vehicles');
    }
};
