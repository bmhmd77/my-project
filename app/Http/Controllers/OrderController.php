<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    /**
     * Checkout: convert the cart into an order.
     *
     * - Calculate total from cart items
     * - Create Order + OrderItems (capturing price at time of purchase)
     * - Decrement product stock
     * - Empty the cart
     */
    public function checkout(): JsonResponse
    {
        $userId = auth('api')->id();

        $cart = Cart::with('items.product')->where('user_id', $userId)->first();

        if (! $cart || $cart->items->isEmpty()) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Your cart is empty',
            ], 400);
        }

        // Validate stock for every item before proceeding
        foreach ($cart->items as $item) {
            if ($item->product->stock < $item->quantity) {
                return response()->json([
                    'status'  => 'error',
                    'message' => "Insufficient stock for \"{$item->product->name}\". Only {$item->product->stock} available.",
                ], 400);
            }
        }

        // Use a transaction to ensure data integrity
        $order = DB::transaction(function () use ($cart, $userId) {

            // Calculate total price
            $totalPrice = $cart->items->sum(function ($item) {
                return $item->quantity * $item->product->price;
            });

            // Create the order
            $order = Order::create([
                'user_id'     => $userId,
                'total_price' => $totalPrice,
                'status'      => 'pending',
            ]);

            // Create order items and decrement stock
            foreach ($cart->items as $item) {
                OrderItem::create([
                    'order_id'   => $order->id,
                    'product_id' => $item->product_id,
                    'quantity'   => $item->quantity,
                    'price'      => $item->product->price, // snapshot price
                ]);

                // Decrement product stock
                $item->product->decrement('stock', $item->quantity);
            }

            // Empty the cart
            $cart->items()->delete();

            return $order;
        });

        $order->load('items.product:id,name,slug,image_path');

        return response()->json([
            'status'  => 'success',
            'message' => 'Order placed successfully',
            'data'    => $order,
        ], 201);
    }

    /**
     * Get the authenticated user's order history.
     */
    public function myOrders(): JsonResponse
    {
        $orders = Order::with('items.product:id,name,slug,image_path')
            ->where('user_id', auth('api')->id())
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'status' => 'success',
            'data'   => $orders,
        ]);
    }
}
