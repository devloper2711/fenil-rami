"""
Audit and verify all API endpoints against the live running server.
"""

import json
import requests
import sys

BASE_URL = "http://127.0.0.1:8000"
TOKEN = "2c4f7a1b79b1e6f4d32c9601e8522aa8cd7b740b"
AUTH_HEADER = {"Authorization": f"Token {TOKEN}"}

endpoints = [
    # Public Read Endpoints
    ("GET", "/api/v1/health/", "Health check & db connectivity", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/portfolio/", "Full aggregated portfolio JSON schema", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/profile/", "Public profile, roles, bio & socials", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/settings/", "Site settings, SEO tags & footer copy", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/projects/", "Published projects showcase list", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/projects/cmhp-pharma-erp/", "Single project detail with gallery & challenges", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/competencies/", "Core competencies list", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/skills/", "Categorized skills list", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/experience/", "Experience entries and work bullets", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/education/", "Academic degrees and institutions", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/leadership/", "Leadership and extracurricular roles", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/certificates/", "Certifications (clean empty array)", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/hackathons/", "Hackathon records (clean empty array)", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/achievements/", "Achievements records (clean empty array)", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/testimonials/", "Testimonials records (clean empty array)", "Public", "existing", None, None, [200]),
    ("GET", "/api/v1/resume/", "Active resume binary PDF stream download", "Public", "existing", None, None, [200]),
    
    # Public Write Endpoints
    ("POST", "/api/v1/contact/", "Submit message with honeypot & turnstile", "Public", "fixed", None, {"name": "Test Runner", "email": "tester@test.com", "message": "Test contact submission", "website_hp": ""}, [201]),
    
    # OpenAPI Docs
    ("GET", "/api/schema/", "OpenAPI 3 JSON Schema download", "Public", "existing", None, None, [200]),
    ("GET", "/api/docs/", "Swagger UI interactive API explorer", "Public", "existing", None, None, [200]),

    # Admin Auth Endpoints
    ("GET", "/api/v1/admin/auth/me/", "Current authenticated admin profile", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("GET", "/api/v1/admin/dashboard/", "Summary counters & profile completeness score", "Admin", "existing", AUTH_HEADER, None, [200]),
    
    # Admin CRUD Endpoints
    ("GET", "/api/v1/admin/profile/", "View admin editable profile", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("PATCH", "/api/v1/admin/profile/", "Update profile headline/bio/socials", "Admin", "existing", AUTH_HEADER, {"statement": "Updated statement check"}, [200]),
    ("GET", "/api/v1/admin/settings/", "View editable site settings", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("PATCH", "/api/v1/admin/settings/", "Update site settings copy", "Admin", "existing", AUTH_HEADER, {"currently_building_status": "In progress"}, [200]),
    ("GET", "/api/v1/admin/projects/", "List all projects (including drafts)", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("GET", "/api/v1/admin/projects/1/", "Retrieve project #1 full details", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("PATCH", "/api/v1/admin/projects/1/", "Update project metadata", "Admin", "existing", AUTH_HEADER, {"order": 1}, [200]),
    ("GET", "/api/v1/admin/skills/", "List all skills with groups", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("GET", "/api/v1/admin/competencies/", "List all competencies", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("PATCH", "/api/v1/admin/competencies/1/", "Update competency order/visibility", "Admin", "existing", AUTH_HEADER, {"order": 1}, [200]),
    ("GET", "/api/v1/admin/experience/", "List all experience and bullet items", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("PATCH", "/api/v1/admin/experience/1/", "Update experience record", "Admin", "existing", AUTH_HEADER, {"order": 1}, [200]),
    ("GET", "/api/v1/admin/education/", "List all education entries", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("PATCH", "/api/v1/admin/education/1/", "Update education entry", "Admin", "existing", AUTH_HEADER, {"order": 1}, [200]),
    ("GET", "/api/v1/admin/certificates/", "List certificates for admin", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("GET", "/api/v1/admin/achievements/", "List achievements and hackathons", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("GET", "/api/v1/admin/leadership/", "List leadership entries", "Admin", "existing", AUTH_HEADER, None, [200]),
    ("PATCH", "/api/v1/admin/leadership/1/", "Update leadership entry", "Admin", "existing", AUTH_HEADER, {"order": 1}, [200]),
    ("GET", "/api/v1/admin/messages/", "Inbox messages list", "Admin", "existing", AUTH_HEADER, None, [200]),

    # Security check: Unauthorized access rejection
    ("GET", "/api/v1/admin/messages/", "Auth enforcement test (no token)", "Admin", "existing", None, None, [401, 403]),
    ("GET", "/api/v1/admin/dashboard/", "Auth enforcement test (no token)", "Admin", "existing", None, None, [401, 403]),
]

def run():
    print(f"Auditing {len(endpoints)} API endpoints against {BASE_URL}...\n")
    results = []
    
    for method, path, purpose, access, status_type, headers, payload, expected_codes in endpoints:
        url = f"{BASE_URL}{path}"
        req_headers = {"User-Agent": "EndpointAuditor/1.0"}
        if headers:
            req_headers.update(headers)
        
        try:
            if method == "GET":
                r = requests.get(url, headers=req_headers, timeout=5)
            elif method == "POST":
                r = requests.post(url, headers=req_headers, json=payload, timeout=5)
            elif method == "PATCH":
                r = requests.patch(url, headers=req_headers, json=payload, timeout=5)
            elif method == "DELETE":
                r = requests.delete(url, headers=req_headers, timeout=5)
            
            passed = r.status_code in expected_codes
            result_str = "PASS" if passed else f"FAIL ({r.status_code})"
            results.append((method, path, purpose, access, status_type, result_str, passed))
        except Exception as e:
            results.append((method, path, purpose, access, status_type, f"ERROR ({e})", False))

    # Print markdown table
    print("| Method | URL | Purpose | Access | Status | Result |")
    print("|---|---|---|---|---|---|")
    for method, path, purpose, access, status_type, res, passed in results:
        print(f"| `{method}` | `{path}` | {purpose} | {access} | {status_type} | **{res}** |")

    total = len(results)
    passed_count = sum(1 for *_, p in results if p)
    print(f"\nAudit complete: {passed_count}/{total} endpoints passed.")
    return passed_count == total

if __name__ == "__main__":
    success = run()
    sys.exit(0 if success else 1)
