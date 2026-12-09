"""Build the map markers from published talk locations in _talks/."""

import json
from pathlib import Path

import yaml
from geopy.extra.rate_limiter import RateLimiter
from geopy.geocoders import Nominatim


def read_locations(talks_dir):
    locations = set()
    for path in talks_dir.rglob("*.md"):
        with path.open(encoding="utf-8") as source:
            if source.readline().strip() != "---":
                continue
            header = []
            for line in source:
                if line.strip() == "---":
                    break
                header.append(line)
        talk = yaml.safe_load("".join(header)) or {}
        location = (talk.get("location") or "").strip()
        if talk.get("published", True) and location:
            locations.add(location)
    return sorted(locations)


def main():
    root = Path(__file__).resolve().parent
    geocoder = Nominatim(user_agent="ambitioncx.github.io-talkmap", timeout=10)
    geocode = RateLimiter(geocoder.geocode, min_delay_seconds=1, swallow_exceptions=False)
    points = []
    for location in read_locations(root / "_talks"):
        result = geocode(location)
        if result is None:
            raise ValueError(f"Could not locate {location!r} from _talks")
        points.append([location, result.latitude, result.longitude])

    data = json.dumps(points, ensure_ascii=False, indent=2)
    (root / "talkmap" / "org-locations.js").write_text(
        f"var addressPoints = {data};\n", encoding="utf-8"
    )


if __name__ == "__main__":
    main()
