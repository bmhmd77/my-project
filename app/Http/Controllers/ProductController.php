<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    /**
     * Display a listing of all products with their seller and category.
     * Public access.
     */
    public function index(): JsonResponse
    {
        $products = Product::with(['seller:id,name,email', 'category:id,name,slug'])->get();

        return response()->json([
            'status' => 'success',
            'data'   => $products,
        ]);
    }

    /**
     * Display a single product with its seller and category.
     * Public access.
     */
    public function show(int $id): JsonResponse
    {
        $product = Product::with(['seller:id,name,email', 'category:id,name,slug'])->find($id);

        if (! $product) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Product not found',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data'   => $product,
        ]);
    }

    /**
     * Store a new product (classifieds model).
     * Any authenticated user can post a listing.
     * Accepts multipart/form-data for image upload.
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'category_id'     => 'required|integer|exists:categories,id',
            'name'            => 'required|string|max:255',
            'description'     => 'required|string',
            'price'           => 'required|numeric|min:0',
            'whatsapp_number' => 'required|string|max:20',
            'image'           => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Validation failed',
                'errors'  => $validator->errors(),
            ], 422);
        }

        // Handle image upload
        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('products', 'public');
        }

        $product = Product::create([
            'seller_id'       => auth('api')->id(),
            'category_id'     => $request->category_id,
            'name'            => $request->name,
            'slug'            => Str::slug($request->name) . '-' . uniqid(),
            'description'     => $request->description,
            'price'           => $request->price,
            'stock'           => 0,
            'whatsapp_number' => $request->whatsapp_number,
            'image_path'      => $imagePath,
        ]);

        $product->load(['seller:id,name,email', 'category:id,name,slug']);

        return response()->json([
            'status'  => 'success',
            'message' => 'Product created successfully',
            'data'    => $product,
        ], 201);
    }

    /**
     * Update an existing product.
     * Seller only — must be the product owner.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $product = Product::find($id);

        if (! $product) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Product not found',
            ], 404);
        }

        // Ensure the authenticated seller owns this product
        if ($product->seller_id !== auth('api')->id()) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Forbidden. You can only update your own products.',
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'category_id' => 'sometimes|required|integer|exists:categories,id',
            'name'        => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'price'       => 'sometimes|required|numeric|min:0',
            'stock'       => 'sometimes|required|integer|min:0',
            'image_path'  => 'nullable|string|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Validation failed',
                'errors'  => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        // Regenerate slug if the name is being updated
        if (isset($data['name'])) {
            $data['slug'] = Str::slug($data['name']) . '-' . uniqid();
        }

        $product->update($data);
        $product->load(['seller:id,name,email', 'category:id,name,slug']);

        return response()->json([
            'status'  => 'success',
            'message' => 'Product updated successfully',
            'data'    => $product,
        ]);
    }

    /**
     * Delete a product.
     * Seller only — must be the product owner.
     */
    public function destroy(int $id): JsonResponse
    {
        $product = Product::find($id);

        if (! $product) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Product not found',
            ], 404);
        }

        // Ensure the authenticated seller owns this product
        if ($product->seller_id !== auth('api')->id()) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Forbidden. You can only delete your own products.',
            ], 403);
        }

        $product->delete();

        return response()->json([
            'status'  => 'success',
            'message' => 'Product deleted successfully',
        ]);
    }
}
