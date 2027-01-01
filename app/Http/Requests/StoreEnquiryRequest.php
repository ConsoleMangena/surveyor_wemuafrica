<?php

namespace App\Http\Requests;

use App\Models\Enquiry;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreEnquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'organisation' => ['nullable', 'string', 'max:150'],
            'email' => ['nullable', 'required_without:phone', 'email:rfc', 'max:190'],
            'phone' => ['nullable', 'required_without:email', 'string', 'max:40'],
            'project_type' => ['required', 'string', Rule::in(Enquiry::PROJECT_TYPES)],
            'service_interest' => ['nullable', 'string', 'max:120'],
            'location' => ['nullable', 'string', 'max:150'],
            'message' => ['required', 'string', 'min:20', 'max:4000'],
            'consent' => ['accepted'],
            // Honeypot: real visitors never see or fill this field.
            'website' => ['nullable', 'string', 'max:0'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'email.required_without' => 'Give us either an email address or a phone number so we can reply.',
            'phone.required_without' => 'Give us either a phone number or an email address so we can reply.',
            'message.min' => 'A little more detail helps: even one sentence about the site and what you need.',
            'consent.accepted' => 'Please confirm we may contact you about this enquiry.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'project_type' => 'project type',
            'service_interest' => 'service',
        ];
    }
}
