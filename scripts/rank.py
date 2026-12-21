#This scrapes my ranks to return everything I am globally ranked in, used for updating the Competition section

import json
import sys
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen


USER_URL = "https://pokemonshowdown.com/users/astelea.json"
LADDER_URL = "https://pokemonshowdown.com/ladder/{format}.json"
TARGET_USERNAME = "astelea"
REQUEST_TIMEOUT_SECONDS = 30


def fetch_json(url):
    request = Request(url, headers={"User-Agent": "Astelea rank scraper"})

    try:
        with urlopen(request, timeout=REQUEST_TIMEOUT_SECONDS) as response:
            return json.load(response)
    except HTTPError as error:
        raise RuntimeError(f"HTTP {error.code} while fetching {url}") from error
    except URLError as error:
        raise RuntimeError(f"Unable to fetch {url}: {error.reason}") from error
    except json.JSONDecodeError as error:
        raise RuntimeError(f"Invalid JSON received from {url}") from error


def find_rank(ladder, username):
    entries = ladder.get("toplist")
    if not isinstance(entries, list):
        raise RuntimeError("Ladder response did not contain a toplist")

    for rank, entry in enumerate(entries, start=1):
        if entry.get("username", "").casefold() == username.casefold():
            return rank

    return None


def main():
    user = fetch_json(USER_URL)
    ratings = user.get("ratings")
    if not isinstance(ratings, dict):
        raise RuntimeError("User response did not contain a ratings object")

    for format_name in ratings:
        ladder_url = LADDER_URL.format(format=quote(format_name, safe=""))
        ladder = fetch_json(ladder_url)
        rank = find_rank(ladder, TARGET_USERNAME)

        if rank is not None:
            print(f"{format_name} | #{rank}")


if __name__ == "__main__":
    try:
        main()
    except (RuntimeError, AttributeError, TypeError) as error:
        print(f"Error: {error}", file=sys.stderr)
        sys.exit(1)