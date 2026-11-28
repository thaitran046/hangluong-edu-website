#!/usr/bin/env python3
"""
Verify In-Page Anchor Links and ID Integrity for HTML files.
Usage:
    python3 verify_links.py [path_to_html_file_or_directory]
"""

import sys
import os
import re

def verify_file(file_path):
    print(f"\nAuditing: {file_path}")
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print(f"  [ERROR] Could not read file: {e}")
        return False

    # Extract all IDs
    id_matches = re.findall(r'\bid=[\"\']([^\"\']+)[\"\']', content)
    ids_set = set(id_matches)

    # Check duplicate IDs
    seen_ids = set()
    dup_ids = set()
    for item_id in id_matches:
        if item_id in seen_ids:
            dup_ids.add(item_id)
        seen_ids.add(item_id)

    if dup_ids:
        print(f"  [WARNING] Duplicate IDs found ({len(dup_ids)}): {list(dup_ids)[:5]}")
    else:
        print(f"  [OK] All {len(ids_set)} IDs are unique.")

    # Extract all in-page anchor links (href="#something")
    hash_links = re.findall(r'href=[\"\']#([^\"\'\s]+)[\"\']', content)
    unique_hashes = set(hash_links)

    broken_links = []
    for h in unique_hashes:
        if h not in ids_set and not re.search(r'name=[\"\']' + re.escape(h) + r'[\"\']', content):
            broken_links.append(h)

    if broken_links:
        print(f"  [FAIL] {len(broken_links)} broken in-page anchor links found:")
        for b in broken_links:
            print(f"    - #{b} -> Target ID not found in HTML!")
        return False
    else:
        print(f"  [PASS] 100% of internal anchor links ({len(unique_hashes)}) match valid target IDs.")
        return True

def main():
    target = sys.argv[1] if len(sys.argv) > 1 else "."
    all_passed = True

    if os.path.isfile(target):
        if not verify_file(target):
            all_passed = False
    elif os.path.isdir(target):
        for root, dirs, files in os.walk(target):
            # Skip hidden folders like .git
            dirs[:] = [d for d in dirs if not d.startswith('.')]
            for f in files:
                if f.endswith('.html'):
                    file_path = os.path.join(root, f)
                    if not verify_file(file_path):
                        all_passed = False

    print("\n" + "="*50)
    if all_passed:
        print("RESULT: ALL AUDITS PASSED CLEANLY! No broken anchors.")
    else:
        print("RESULT: AUDIT COMPLETED WITH WARNINGS/FAILURES.")
    print("="*50)

if __name__ == "__main__":
    main()
