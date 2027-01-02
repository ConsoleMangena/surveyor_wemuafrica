<?php

namespace Tests\Feature;

use App\Models\Enquiry;
use App\Models\Service;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SiteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed();
    }

    public function test_home_page_renders_with_expected_content(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Home')
                ->has('services', 6)
                ->has('fieldwork', 6)
                ->has('equipment', 5)
                ->has('hero.primary.src')
                ->where('services.0.slug', 'land-surveys')
            );
    }

    public function test_every_page_loads(): void
    {
        $pages = [
            '/services' => 'Services/Index',
            '/fieldwork' => 'Fieldwork',
            '/equipment' => 'Equipment',
            '/about' => 'About',
            '/contact' => 'Contact',
        ];

        foreach ($pages as $url => $component) {
            $this->get($url)
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page->component($component));
        }

        foreach (Service::all() as $service) {
            $this->get(route('services.show', $service->slug))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component('Services/Show')
                    ->where('service.slug', $service->slug)
                );
        }
    }

    public function test_unknown_service_returns_404(): void
    {
        $this->get('/services/does-not-exist')->assertNotFound();
    }

    public function test_fieldwork_images_exist_for_every_entry(): void
    {
        $this->get('/fieldwork')
            ->assertOk()
            ->assertInertia(function (Assert $page) {
                $entries = $page->toArray()['props']['entries'];

                $this->assertNotEmpty($entries);

                foreach ($entries as $entry) {
                    $jpeg = public_path(ltrim(parse_url($entry['image']['jpeg'], PHP_URL_PATH), '/'));
                    $this->assertFileExists($jpeg, "Missing image for {$entry['photo']}");
                }
            });
    }

    public function test_enquiry_is_stored_with_valid_input(): void
    {
        $response = $this->post('/contact', [
            'name' => 'Tendai Moyo',
            'organisation' => 'Kadoma Gold',
            'email' => 'tendai@example.co.zw',
            'phone' => '+263 77 000 0000',
            'project_type' => 'Mine surveying & grade control',
            'service_interest' => 'Mine surveying & grade control',
            'location' => 'Kadoma',
            'message' => 'We need a monthly face pick-up and volume reconciliation on two levels.',
            'consent' => '1',
        ]);

        $response->assertRedirect(route('contact'));
        $response->assertSessionHas('status');

        $this->assertDatabaseHas('enquiries', [
            'email' => 'tendai@example.co.zw',
            'project_type' => 'Mine surveying & grade control',
            'status' => 'new',
        ]);
    }

    public function test_enquiry_requires_contact_details_and_consent(): void
    {
        $response = $this->from('/contact')->post('/contact', [
            'name' => 'X',
            'project_type' => 'Something else',
            'message' => 'short',
        ]);

        $response->assertRedirect('/contact');
        $response->assertSessionHasErrors(['email', 'phone', 'message', 'consent']);
        $this->assertDatabaseCount('enquiries', 0);
    }

    public function test_honeypot_submissions_are_rejected(): void
    {
        $response = $this->from('/contact')->post('/contact', [
            'name' => 'Bot Bot',
            'email' => 'bot@example.com',
            'project_type' => 'Something else',
            'message' => 'This is a spam message long enough to pass the minimum length check.',
            'consent' => '1',
            'website' => 'https://spam.example',
        ]);

        $response->assertSessionHasErrors('website');
        $this->assertDatabaseCount('enquiries', 0);
    }

    public function test_project_type_must_be_one_of_the_offered_options(): void
    {
        $this->from('/contact')->post('/contact', [
            'name' => 'Tendai Moyo',
            'email' => 'tendai@example.co.zw',
            'project_type' => 'Bribe a surveyor',
            'message' => 'This is a long enough message to pass the minimum length requirement.',
            'consent' => '1',
        ])->assertSessionHasErrors('project_type');
    }

    public function test_contact_page_prefills_from_a_service_link(): void
    {
        $this->get('/contact?service=geomatics-and-gis')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('preselect.project_type', 'GIS, drone or 3D terrain modelling')
                ->where('preselect.service_interest', 'Geomatics, GIS & 3D terrain modelling')
            );
    }

    public function test_published_contact_details_are_shared_with_every_page(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('company.phone_display', '+263 77 993 3841')
                ->where('company.phone_href', 'tel:+263779933841')
                ->where('company.whatsapp_display', '+263 77 993 3841')
                ->where('company.email', 'info@surveyorwemuafrica.co.zw'),
            );

        $this->get('/contact')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('company.phone_href', 'tel:+263779933841')
                ->where('company.whatsapp_url', fn ($url) => str_starts_with($url, 'https://wa.me/263779933841'))
                ->where('company.email', 'info@surveyorwemuafrica.co.zw'),
            );
    }

    public function test_location_and_google_profile_match_the_business_listing(): void
    {
        $this->get('/about')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('company.city', 'Gweru')
                ->where('company.address_street', 'Third Street')
                ->where('company.address_region', 'Midlands Province')
                ->where('company.google.reviews', 3)
                ->where('company.google.rating', fn ($rating) => (float) $rating >= 4.5),
            );

        // The address reaches the rendered page, not only the shared props.
        $this->get('/contact')
            ->assertOk()
            ->assertSee('Third Street', false)
            ->assertSee('Gweru', false);
    }

    public function test_structured_data_carries_the_published_number(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('+263779933841', false)
            ->assertSee('info@surveyorwemuafrica.co.zw', false);
    }

    public function test_sitemap_lists_services(): void
    {
        $response = $this->get('/sitemap.xml');

        $response->assertOk();
        $response->assertHeader('Content-Type', 'application/xml; charset=UTF-8');
        $this->assertStringContainsString('<urlset', $response->getContent());
        $this->assertStringContainsString(route('services.show', 'mine-surveying'), $response->getContent());
    }
}
