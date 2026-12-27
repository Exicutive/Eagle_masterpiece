# Public API (v1)

Base URL: `/api/v1/`

All public content endpoints are read-only and expose only records with `status=published`. Collection endpoints use page-number pagination (`count`, `next`, `previous`, `results`) and support the documented query filters.

| Endpoint | Purpose | Filters/search |
| --- | --- | --- |
| `GET /company/` | Published company profile | — |
| `GET /services/`, `GET /services/{slug}/` | Published services | `category__slug`, `search` |
| `GET /projects/`, `GET /projects/{slug}/` | Published projects | `category__slug`, `featured`, `search` |
| `GET /project-categories/` | Published project categories | — |
| `GET /articles/`, `GET /articles/{slug}/` | Published articles | `category__slug`, `tags__slug`, `featured`, `search` |
| `GET /blog-categories/` | Published blog categories | — |
| `GET /impact-initiatives/`, `GET /impact-initiatives/{slug}/` | Published initiatives | `focus_areas__slug`, `search` |
| `GET /team/` | Published team profiles | `profile_type` |
| `POST /contact/enquiries/` | Creates a public enquiry | Rate-limited: 5 requests/hour/IP |
| `GET /health/` | Process health check | — |

## Contact request body

```json
{
  "full_name": "Required name",
  "email": "person@example.com",
  "phone": "Optional",
  "organisation": "Optional",
  "enquiry_type": "general | partnership | consultation",
  "subject": "Required subject",
  "message": "Required message of at least 20 characters"
}
```

Successful submission returns `201 Created` with a confirmation object. Internal handling fields, including enquiry status and notes, are never serialized publicly.

## Content management

Staff manage all content through Django Admin (`/admin/`). Public mutation endpoints are deliberately not provided; permissions and editorial workflow stay within Django Admin until a separately authenticated staff API is required.
