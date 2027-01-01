<?php

namespace App\Support;

/**
 * Phone number helpers. Accepts the local Zimbabwe format people actually
 * quote (0779 933 841), a national number without the leading zero, or a full
 * international number, and derives the display, tel: and wa.me forms from it.
 */
class Phone
{
    /**
     * Digits only, with a leading "+" when the number is international.
     */
    public static function digits(?string $number): ?string
    {
        if ($number === null) {
            return null;
        }

        $digits = preg_replace('/\D+/', '', $number);

        if ($digits === null || $digits === '') {
            return null;
        }

        // 0779 933 841 -> 263779933841
        if (str_starts_with($digits, '0')) {
            $digits = '263'.substr($digits, 1);
        } elseif (strlen($digits) === 9) {
            $digits = '263'.$digits;
        }

        return $digits;
    }

    /**
     * E.164 form for hrefs and structured data: +263779933841
     */
    public static function e164(?string $number): ?string
    {
        $digits = self::digits($number);

        return $digits === null ? null : '+'.$digits;
    }

    /**
     * Human form for the page: +263 77 993 3841
     */
    public static function display(?string $number): ?string
    {
        $digits = self::digits($number);

        if ($digits === null) {
            return null;
        }

        if (str_starts_with($digits, '263') && strlen($digits) === 12) {
            return sprintf(
                '+263 %s %s %s',
                substr($digits, 3, 2),
                substr($digits, 5, 3),
                substr($digits, 8, 4),
            );
        }

        return '+'.$digits;
    }

    public static function telHref(?string $number): ?string
    {
        $e164 = self::e164($number);

        return $e164 === null ? null : 'tel:'.$e164;
    }

    public static function whatsappUrl(?string $number, ?string $message = null): ?string
    {
        $digits = self::digits($number);

        if ($digits === null) {
            return null;
        }

        $url = 'https://wa.me/'.$digits;

        return $message ? $url.'?text='.rawurlencode($message) : $url;
    }
}
