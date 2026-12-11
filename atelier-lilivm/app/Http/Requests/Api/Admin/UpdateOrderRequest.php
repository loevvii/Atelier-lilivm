<?php

namespace App\Http\Requests\Api\Admin;

use App\Models\Order;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class UpdateOrderRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'status' => ['required', 'string', Rule::in(Order::STATUSES)],
        ];
    }

    /**
     * Validate the status lifecycle after the base rules pass.
     */
    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $status = $this->input('status');
            $orderNumber = $this->route('orderNumber');

            if (
                ! is_string($status)
                || ! in_array($status, Order::STATUSES, true)
                || ! is_string($orderNumber)
            ) {
                return;
            }

            $order = Order::query()
                ->where('order_number', $orderNumber)
                ->first();

            if ($order === null || $order->canTransitionTo($status)) {
                return;
            }

            $validator->errors()->add(
                'status',
                'This order status transition is not allowed.',
            );
        });
    }
}
