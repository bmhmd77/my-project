<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CartController extends Controller
{
    /**
     * Get the authenticated user's cart with items and product details.
     */
    public function getCart(): JsonResponse
    {
        $cart = Cart::with(['items.product:id,name,slug,price,stock,image_path'])
            ->firstOrCreate(['user_id' => auth('api')->id()]);

        return response()->json([
            'status' => 'success',
            'data'   => $cart,
        ]);
    }

    /**
     * Add a product to the cart (or update quantity if it already exists).
     */
    public function addToCart(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'product_id' => 'required|integer|exists:products,id',
            'quantity'   => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Validation failed',
                'errors'  => $validator->errors(),
            ], 422);
        }

        // Check stock availability
        $product = Product::find($request->product_id);

        if ($product->stock < $request->quantity) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Insufficient stock. Only ' . $product->stock . ' items available.',
            ], 400);
        }

        // Get or create the user's cart
        $cart = Cart::firstOrCreate(['user_id' => auth('api')->id()]);

        // Update quantity if product already in cart, otherwise create new item
        $cartItem = CartItem::where('cart_id', $cart->id)
            ->where('product_id', $request->product_id)
            ->first();

        if ($cartItem) {
            $cartItem->quantity += $request->quantity;
            $cartItem->save();
        } else {
            $cartItem = CartItem::create([
                'cart_id'    => $cart->id,
                'product_id' => $request->product_id,
                'quantity'   => $request->quantity,
            ]);
        }

        $cart->load('items.product:id,name,slug,price,stock,image_path');

        return response()->json([
            'status'  => 'success',
            'message' => 'Product added to cart',
            'data'    => $cart,
        ]);
    }

    /**
     * Remove an item from the cart.
     */
    public function removeFromCart(int $cartItemId): JsonResponse
    {
        $cart = Cart::where('user_id', auth('api')->id())->first();

        if (! $cart) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Cart not found',
            ], 404);
        }

        $cartItem = CartItem::where('id', $cartItemId)
            ->where('cart_id', $cart->id)
            ->first();

        if (! $cartItem) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Cart item not found',
            ], 404);
        }

        $cartItem->delete();

        $cart->load('items.product:id,name,slug,price,stock,image_path');

        return response()->json([
            'status'  => 'success',
            'message' => 'Item removed from cart',
            'data'    => $cart,
        ]);
    }
}
