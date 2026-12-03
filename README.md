# Plant Care Library

A small Node.js app for listing plant care records in HubSpot CRM and adding new records from a browser form.

## HubSpot test account

Use a developer test account. Create a private app with the read and write scopes for `crm.schemas.custom`, `crm.objects.custom`, and `crm.objects.contacts`. Create a **Plant Care Record** custom object and allow it to associate with Contacts.

| Label | Internal name | Field type |
| --- | --- | --- |
| Name | `name` | Single-line text, primary display property |
| Light requirement | `light_requirement` | Single-line text |
| Watering notes | `watering_notes` | Single-line text |

Add at least three records, such as Snake plant, Pothos, and Peace lily.

[Plant Care Records in the HubSpot developer test account](https://app-na2.hubspot.com/contacts/248241389/objects/2-272942408/views/all/list)

## Run locally

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env`. Set `HUBSPOT_ACCESS_TOKEN` to the private app token and `HUBSPOT_OBJECT_TYPE` to the custom object type ID (for example, `2-12345678`). Keep `.env` local.
3. Run `npm start` and open [http://127.0.0.1:3000](http://127.0.0.1:3000).
4. Choose **Add to this table**, save a plant, and confirm it appears on the homepage and in the HubSpot test account.
