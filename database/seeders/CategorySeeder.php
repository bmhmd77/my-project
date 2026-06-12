<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Seed the categories table with Moroccan marketplace categories.
     */
    public function run(): void
    {
        $categories = [
            ['name' => 'Électronique',        'slug' => 'electronique',       'description' => 'Téléphones, ordinateurs, tablettes et accessoires'],
            ['name' => 'Véhicules',            'slug' => 'vehicules',          'description' => 'Voitures, motos et pièces détachées'],
            ['name' => 'Immobilier',           'slug' => 'immobilier',         'description' => 'Appartements, maisons et terrains'],
            ['name' => 'Mode & Vêtements',     'slug' => 'mode-vetements',     'description' => 'Vêtements, chaussures et accessoires'],
            ['name' => 'Maison & Jardin',      'slug' => 'maison-jardin',      'description' => 'Meubles, décoration et électroménager'],
            ['name' => 'Services',             'slug' => 'services',           'description' => 'Services professionnels et freelance'],
            ['name' => 'Emploi',               'slug' => 'emploi',             'description' => 'Offres et demandes d\'emploi'],
            ['name' => 'Loisirs',              'slug' => 'loisirs',            'description' => 'Sport, musique, livres et jeux'],
            ['name' => 'Beauté & Bien-être',   'slug' => 'beaute-bien-etre',   'description' => 'Cosmétiques, soins et produits naturels'],
            ['name' => 'Artisanat',            'slug' => 'artisanat',          'description' => 'Produits artisanaux marocains'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
