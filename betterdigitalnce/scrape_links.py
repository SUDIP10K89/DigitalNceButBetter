

import os
import json
import logging

import requests
from bs4 import BeautifulSoup


PAGES = [
    {"label": "1st Semester",  "url": "https://digitalnce.com/ioe_questions/1stsem.php"},
    {"label": "2nd Semester",  "url": "https://digitalnce.com/ioe_questions/2ndsem.php"},
    {"label": "3rd Semester",  "url": "https://digitalnce.com/ioe_questions/3rdsem.php"},
    {"label": "4th Semester",  "url": "https://digitalnce.com/ioe_questions/4thsem.php"},
    {"label": "5th Semester",  "url": "https://digitalnce.com/ioe_questions/5thsem.php"},
    {"label": "6th Semester",  "url": "https://digitalnce.com/ioe_questions/6thsem.php"},
    {"label": "7th Semester",  "url": "https://digitalnce.com/ioe_questions/7thsem.php"},
    {"label": "8th Semester",  "url": "https://digitalnce.com/ioe_questions/8thsem.php"},
    {"label": "Elective I",    "url": "https://digitalnce.com/ioe_questions/elective1.php"},
    {"label": "Elective II",   "url": "https://digitalnce.com/ioe_questions/elective2.php"},
    {"label": "Elective III",  "url": "https://digitalnce.com/ioe_questions/elective3.php"},
]

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    )
}

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s  %(levelname)-8s %(message)s",
    datefmt="%H:%M:%S",
)
log = logging.getLogger(__name__)


def scrape_page(label: str, url: str) -> list[dict]:
    try:
        resp = requests.get(url, headers=HEADERS, timeout=15)
        resp.raise_for_status()
    except requests.RequestException as e:
        log.error("Failed to fetch %s — %s", url, e)
        return []

    soup = BeautifulSoup(resp.text, "html.parser")

    h1 = soup.find("h1")
    page_title = h1.get_text(strip=True) if h1 else label

    subjects = []
    for a_tag in soup.select("table a[href]"):
        name = a_tag.get_text(strip=True)
        link = a_tag["href"].strip()
        if not name or not link:
            continue

        if "drive.google.com" in link:
            link_type = "google_drive"
        elif "sharepoint.com" in link:
            link_type = "sharepoint"
        else:
            link_type = "other"

        subjects.append({
            "semester":     page_title,  
            "subject_name": name,
            "link":         link,
            "link_type":    link_type,
            "source_url":   url,
        })

    log.info("%-15s → %d subjects", page_title, len(subjects))
    return subjects


def scrape_all() -> list[dict]:
    all_subjects = []
    for page in PAGES:
        all_subjects.extend(scrape_page(page["label"], page["url"]))
    return all_subjects






def restructure_to_nested(subjects: list[dict]) -> list[dict]:
    """Restructure flat subject list into nested format by semester."""
    from collections import defaultdict
    
    semester_dict = defaultdict(list)
    
    for subject in subjects:
        semester = subject["semester"]
        semester_dict[semester].append({
            "name": subject["subject_name"],
            "link": subject["link"],
            "link_type": subject["link_type"],
        })
    
    # Preserve semester order from PAGES
    semester_order = [page["label"] for page in PAGES]
    result = []
    
    for semester_label in semester_order:
        if semester_label in semester_dict:
            result.append({
                "semester": semester_label,
                "subjects": semester_dict[semester_label],
            })
    
    return result


def save_to_json(subjects: list[dict], filename: str = "data.json"):
    """Save restructured data to JSON file."""
    nested_data = restructure_to_nested(subjects)
    
    with open(filename, "w", encoding="utf-8") as f:
        json.dump(nested_data, f, indent=2, ensure_ascii=False)
    
    log.info("Data saved to %s", filename)


def main():
    log.info("Starting IOE scraper...")
    subjects = scrape_all()
    log.info("Total subjects scraped: %d", len(subjects))

    if subjects:
        save_to_json(subjects)
    else:
        log.warning("Nothing scraped — check network or page structure.")

    log.info("Done.")


if __name__ == "__main__":
    main()