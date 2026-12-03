# Plant Care Library

A small Node.js app for listing plant care records in HubSpot CRM and adding new records from a browser form.

## HubSpot test account

Use a developer test account. Create a private app with the read and write scopes for `crm.schemas.custom`, `crm.objects.custom`, and `crm.objects.contacts`. Create a **Plant Care Record** custom object and allow it to associate with Contacts.

| Label | Internal name | Field type |
| --- | --- | --- |
| Name | `name` | Single-line text, primary display property |
| Light | `light_requirement` | Single-line text |
| Watering notes | `watering_notes` | Multi-line text |

Add at least three records, such as Snake plant, Pothos, and Peace lily.

The test-account list view URL has the form `https://app.hubspot.com/contacts/<test-account-id>/objects/<custom-object-id>/views/all/list`. Add the actual list-view link here after setting up the object.

## Run locally

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env`. Set `HUBSPOT_ACCESS_TOKEN` to the private app token and `HUBSPOT_OBJECT_TYPE` to the custom object type ID (for example, `2-12345678`). Keep `.env` local.
3. Run `npm start` and open [http://127.0.0.1:3000](http://127.0.0.1:3000).
4. Choose **Add to this table**, save a plant, and confirm it appears on the homepage and in the HubSpot test account.
