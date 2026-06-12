<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class ProductTest extends TestCase
{
    use RefreshDatabase, WithFaker;

    protected function setUp(): void
    {
        parent::setUp();
        // Create a category to satisfy foreign key constraints during product creation
        Category::factory()->create(['id' => 1, 'name' => 'Électronique', 'slug' => 'electronique']);
    }

    /**
     * Test fetching all products.
     *
     * @return void
     */
    public function test_can_fetch_all_products(): void
    {
        // Arrange
        Product::factory()->count(3)->create([
            'category_id' => 1,
            'seller_id' => User::factory()->create()->id
        ]);

        // Act
        $response = $this->getJson('/api/products');

        // Assert
        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'status',
                     'message',
                     'data' => [
                         '*' => ['id', 'name', 'price', 'whatsapp_number', 'category']
                     ]
                 ]);
    }

    /**
     * Test an authenticated user can create a product listing.
     *
     * @return void
     */
    public function test_authenticated_user_can_create_product(): void
    {
        // Arrange
        $user = User::factory()->create();

        $payload = [
            'name' => 'Used iPhone 13',
            'price' => 4500,
            'category_id' => 1,
            'description' => 'Good condition, no scratches. Comes with box.',
            'whatsapp_number' => '+212600000000',
        ];

        // Act
        $response = $this->actingAs($user, 'api')->postJson('/api/products', $payload);

        // Assert
        $response->assertStatus(201)
                 ->assertJsonFragment([
                     'name' => 'Used iPhone 13',
                     'price' => 4500,
                 ]);

        $this->assertDatabaseHas('products', [
            'name' => 'Used iPhone 13',
            'whatsapp_number' => '+212600000000',
        ]);
    }

    /**
     * Test an unauthenticated user cannot create a product listing.
     *
     * @return void
     */
    public function test_unauthenticated_user_cannot_create_product(): void
    {
        // Arrange
        $payload = [
            'name' => 'Used iPhone 13',
            'price' => 4500,
            'category_id' => 1,
            'description' => 'Good condition.',
            'whatsapp_number' => '+212600000000',
        ];

        // Act
        $response = $this->postJson('/api/products', $payload);

        // Assert
        $response->assertStatus(401);
    }
}
