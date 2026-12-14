# Tide House — Content Checklist

Status: fictional fact sheet approved by the owner on 2026-12-14  
Current content class: `portfolio-fictional`

## Status vocabulary

- `missing`: no source or draft exists.
- `draft-fictional`: proposed for internal layout review only.
- `approved-fictional`: owner-approved for a disclosed fictional portfolio demo.
- `approved-client`: traceable real-client content, permitted only in that client's isolated deployment.
- `excluded`: intentionally not shown.

Tide House is fictional. Its facts are owner-approved fictional content for a disclosed portfolio demo, not verified facts about a real property. Do not add anything that is not in the approval record below.

## Approval record (2026-12-14)

The owner approved the drafted fact sheet in conversation on 2026-12-14 with one change: the Garden Villa gets a private plunge pool (so every villa has its own pool, matching the hero line) and its rates become ₱9,000 / ₱11,000. It is implemented in `src/data/demo/tide-house.ts`.

| Item | Approved fictional content |
|---|---|
| Property | 3 private pool villas, one of each type, on "a quiet stretch of the Philippine coast" |
| Pool Villa | Up to 2 guests; 1 king bed; 1 bathroom plus an outdoor shower; 55 sqm; private plunge pool; ₱9,500 Sun–Thu, ₱11,500 Fri–Sat and holidays |
| Garden Villa | Up to 4 guests; 1 queen and 2 single beds; 1 bathroom; 65 sqm; private plunge pool; ₱9,000 Sun–Thu, ₱11,000 Fri–Sat and holidays |
| Family Villa | Up to 6 guests; 2 bedrooms (1 king; 2 queens); 2 bathrooms; 110 sqm; private pool (no size given); kitchenette; ₱16,500 Sun–Thu, ₱19,500 Fri–Sat and holidays, for up to 4 guests |
| Included in rates | Breakfast for the villa's guests, daily housekeeping, Wi-Fi, parking |
| Extra guests | Family Villa only: ₱1,500 per night for guests 5 and 6, breakfast included. Children under 6 stay free sharing existing beds |
| Deposit and payment | 50% down payment to confirm, balance at check-in; ₱3,000 refundable security deposit per villa, paid at check-in; GCash, bank transfer or cash |
| Times | Check-in 2:00 PM, check-out 12:00 noon. Early check-in or late check-out on request, subject to availability, ₱1,000 per hour |
| Cancellation | Full refund up to 14 days before arrival; 50% from 13 to 7 days; under 7 days or no-show non-refundable, but the payment can be moved to a new date once, within 3 months; free rebooking if a storm warning signal is raised for the area on the guest's dates |
| Villa amenities | Air-conditioning, Wi-Fi, fridge, coffee and tea, safe, bath and pool towels, toiletries; Family Villa adds a kitchenette |
| Resort amenities | Main pool, gardens, beach access, breakfast at the clubhouse, free on-site parking, 24-hour security |
| House rules | No smoking or vaping indoors (designated area outside); no pets; no parties or events; quiet hours 10 PM–7 AM; visitors register at reception and leave by 9 PM; children supervised in the pools at all times (no lifeguard on duty) |
| Location | Generic only. No town, map, nearby place names or travel times. "The exact address and directions are sent with your booking confirmation." |
| Arrival | By car: free parking on site. By public transport: tell the resort which town terminal you are arriving at and it will advise. On arrival: check in at reception |
| FAQ | 8 questions: breakfast, private pools, children, food and cooking, day visitors, booking and payment, storms, beachfront |
| Home facts band | "3 / Pool villas", "₱9,000 / From, per night", "6 / Guests, max" |
| Rates note | "Sample rates for illustration." shown under every rate |
| Disclosure | "Fictional sample by Staycation Studio · Back to showroom" bar on every page, repeated in the footer and in every page's meta description |

Interpretation notes:
- "Barkada" guest copy says "room for up to six"; this is the Family Villa capacity, not a group package.
- The storm rule is worded as "you can move your booking for free"; no refund is promised.

## 1. Identity and publication

| Required item | Current status |
|---|---|
| Public display name and spelling ("Tide House") | `approved-fictional` |
| Content class and publication mode | `portfolio-fictional` |
| Fictional-demo disclosure | `approved-fictional` |
| Positioning line ("Three private pool villas on a quiet stretch of the Philippine coast.") | `approved-fictional` |
| Route family (`/designs/resort-villa/`, six pages) | `approved-fictional` |
| Page titles, descriptions, robots policy (`noindex` until launch) | `approved-fictional` |
| Studio back link (`/#designs`) | `approved-fictional` |

## 2. Accommodation, rates and policies

| Required item | Current status |
|---|---|
| Villa types, capacities, beds, bathrooms, sizes, pools | `approved-fictional` |
| Rates, inclusions, extra guests, children | `approved-fictional` |
| Deposit, payment methods, times, cancellation | `approved-fictional` |
| Villa and resort amenities | `approved-fictional` |
| House rules | `approved-fictional` |
| Accessibility details | `excluded` |
| Real reviews, ratings, awards, occupancy or availability | `excluded` |
| Testimonials layout sample (owner decision 2026-12-15): three labelled template slides in `tideReviews`, credited "— Guest name · Google review" / "Facebook review", under "Review layout · sample"; no realistic quotes or reviewer names. Home shows it on a plain bark band (no photo); The Villas shows it as a card over the garden-path photo. The star slide shows five outline (empty) stars with the visible text "Star rating from the source review" (also what screen readers hear); there is no filled star row and no numeric rating anywhere (changed 2026-12-15). This resolves the tension with AGENTS.md ("Never fabricate … star ratings"): the sample shows where a rating would go, but asserts no rating. | `approved-fictional` |

## 3. Location and contact

| Required item | Current status |
|---|---|
| Generic area wording | `approved-fictional` |
| Address, map, nearby places, travel times | `excluded` |
| Arrival steps | `approved-fictional` |
| Booking or chat channels | `excluded` (shown only as non-clickable "Example channels") |
| Real action | "Talk to Staycation Studio" → `/#contact` |

## 4. Photography

| Required item | Current status |
|---|---|
| Interim stock set (7 photos, `docs/ASSET_REGISTER.md`, "Tide House photography") | `approved-fictional` as illustrative stock |
| Single-shoot replacement set (3 villa exteriors, 2 wide views, 1 bedroom, 2 details) | `missing`; swap is data-only via `tidePhotos` and `tidePhotoSlots` |
