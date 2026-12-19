"""Write today's Sunup briefing to news/today.json.

Run daily by .github/workflows/daily-news.yml. Uses Claude with server-side web
search to find the day's real finance, geopolitics and AI news, then turns it
into stories, a market board, a quiz, one fresh drill per course and a
Clusters puzzle. Needs ANTHROPIC_API_KEY in the environment.
"""

import datetime as dt
import json
import os
import pathlib
import sys

import anthropic

ROOT = pathlib.Path(__file__).resolve().parent.parent
NEWS_DIR = ROOT / "news"
MODEL = "claude-opus-5-5"

QUESTION = {
    "type": "object",
    "properties": {
        "type": {"type": "string", "enum": ["mc", "tf"]},
        "prompt": {"type": "string"},
        "options": {"type": "array", "items": {"type": "string"}},
        "answer": {"type": "integer"},
        "explain": {"type": "string"},
    },
    "required": ["type", "prompt", "options", "answer", "explain"],
    "additionalProperties": False,
}
DRILL = {
    "type": "object",
    "properties": {
        "title": {"type": "string"},
        "teach": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {"title": {"type": "string"}, "body": {"type": "string"}},
                "required": ["title", "body"],
                "additionalProperties": False,
            },
        },
        "questions": {"type": "array", "items": QUESTION},
    },
    "required": ["title", "teach", "questions"],
    "additionalProperties": False,
}
SCHEMA = {
    "type": "object",
    "properties": {
        "headline_of_day": {"type": "string"},
        "board_note": {"type": "string"},
        "market_board": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "level": {"type": "string"},
                    "change": {"type": "string"},
                },
                "required": ["name", "level", "change"],
                "additionalProperties": False,
            },
        },
        "stories": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "category": {
                        "type": "string",
                        "enum": ["markets", "macro", "geopolitics", "deals", "ai", "ai_research", "ai_safety"],
                    },
                    "headline": {"type": "string"},
                    "summary": {"type": "string"},
                    "why_it_matters": {"type": "string"},
                    "learn": {"type": "string"},
                    "source": {"type": "string"},
                    "url": {"type": "string"},
                },
                "required": ["category", "headline", "summary", "why_it_matters", "learn", "source", "url"],
                "additionalProperties": False,
            },
        },
        "quiz": {"type": "array", "items": QUESTION},
        "drills": {
            "type": "object",
            "properties": {"es": DRILL, "fin": DRILL, "ai": DRILL},
            "required": ["es", "fin", "ai"],
            "additionalProperties": False,
        },
        "clusters": {
            "type": "object",
            "properties": {
                "groups": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "properties": {
                            "name": {"type": "string"},
                            "items": {"type": "array", "items": {"type": "string"}},
                        },
                        "required": ["name", "items"],
                        "additionalProperties": False,
                    },
                }
            },
            "required": ["groups"],
            "additionalProperties": False,
        },
    },
    "required": ["headline_of_day", "board_note", "market_board", "stories", "quiz", "drills", "clusters"],
    "additionalProperties": False,
}

SYSTEM = """You write the morning briefing for Sunup, a personal learning app.
The learner is a university student preparing for finance summer internships and a
finance graduate job, who also wants to become an AI researcher/engineer who builds
models (not just apps on top of them), and is learning Spanish (around A2-B1, moving
to advanced).

Rules:
- Use web search. Every story must be real, from the last ~48 hours, with a working
  https URL to a reputable source you actually found. Never invent facts, figures or
  quotes. If a number is uncertain, leave it out.
- Market board: 6-8 levels (S&P 500, 10Y US Treasury yield, Fed funds target range,
  EUR/USD, GBP/USD, Brent, gold, Bitcoin) from the latest close you can verify, with
  the daily change as a signed string like "+0.4%" or "-3bp". If you cannot verify a
  level, omit that row. Put the as-of date/time in board_note.
- Stories: 8-10. About 5 on markets, macro, deals and geopolitics (what moved, why,
  central banks, data, M&A/IPO, conflicts or trade affecting markets); about 4 on AI
  (model releases, research, compute/chips, policy, safety). Summaries are 2-3 plain
  sentences. "why_it_matters" explains the market or industry impact. "learn" names
  one concept from the story and explains it in one sentence (e.g. "Credit spread:
  ...").
- quiz: 6-8 questions testing understanding of today's stories (not trivia about
  exact numbers). type "mc" has 3-4 options; type "tf" has options ["True", "False"].
  answer is the 0-based index of the correct option. explain is 1-2 sentences.
- drills: one short fresh lesson per course, 2 teach cards (body max ~45 words, may use
  **bold**) and 5 questions. es: an intermediate-to-advanced Spanish grammar point or
  useful phrases, ideally tied to a news theme (prompts can be in Spanish).
  fin: a finance technical or market concept connected to today's news. ai: an AI/ML
  concept connected to today's AI news or the fundamentals of how LLMs work.
- clusters: exactly 4 groups of exactly 4 short items (1-3 words each), mixing finance,
  AI and Spanish, all 16 items distinct, each item belonging to only one group.
- Plain text only. No HTML. British or American English is fine.
"""


def build_prompt(today: str) -> str:
    return (
        f"Today is {today}. Search the web for today's and yesterday's most important "
        "markets, macro, geopolitics, deals and AI news, verify the key market levels, "
        "then return the briefing JSON."
    )


def validate(data: dict) -> None:
    assert data["stories"], "no stories"
    for s in data["stories"]:
        assert s["url"].startswith("https://"), f"bad url: {s['url']}"
    qs = list(data["quiz"])
    for d in data["drills"].values():
        qs += d["questions"]
    for q in qs:
        assert 2 <= len(q["options"]) <= 5, f"bad options: {q}"
        assert 0 <= q["answer"] < len(q["options"]), f"bad answer index: {q}"
    groups = data["clusters"]["groups"]
    items = [i.strip().lower() for g in groups for i in g["items"]]
    if len(groups) != 4 or any(len(g["items"]) != 4 for g in groups) or len(set(items)) != 16:
        print("clusters puzzle malformed; dropping it so the app uses its own", file=sys.stderr)
        data["clusters"] = {"groups": []}


def main() -> None:
    today = dt.datetime.now(dt.timezone.utc).date().isoformat()
    client = anthropic.Anthropic()
    messages = [{"role": "user", "content": build_prompt(today)}]
    tools = [{"type": "web_search_20260318", "name": "web_search", "max_uses": 12}]
    request = dict(
        model=MODEL,
        max_tokens=64000,
        system=SYSTEM,
        tools=tools,
        output_config={"effort": "medium", "format": {"type": "json_schema", "schema": SCHEMA}},
        betas=["server-side-fallback-2026-07-01"],
        fallbacks="default",
    )

    def call(msgs):
        with client.beta.messages.stream(messages=msgs, **request) as stream:
            return stream.get_final_message()

    try:
        response = call(messages)
        for _ in range(5):  # resume server-side tool loops that paused
            if response.stop_reason != "pause_turn":
                break
            messages.append({"role": "assistant", "content": response.content})
            response = call(messages)
    except anthropic.AuthenticationError:
        sys.exit("ANTHROPIC_API_KEY is missing or invalid. Add it as a repository secret.")
    except anthropic.RateLimitError:
        sys.exit("Rate limited by the API even after retries; try again later.")
    except anthropic.APIStatusError as e:
        sys.exit(f"API error {e.status_code}: {e.message}")
    except anthropic.APIConnectionError:
        sys.exit("Could not reach the Anthropic API.")

    if response.stop_reason == "refusal":
        sys.exit(f"Model declined the request: {response.stop_details}")
    if response.stop_reason == "pause_turn":
        sys.exit("Turn still paused after 5 resumes; giving up for today.")
    if response.stop_reason == "max_tokens":
        sys.exit("Response hit max_tokens before the JSON was complete.")

    text = next((b.text for b in reversed(response.content) if b.type == "text"), None)
    if not text:
        sys.exit("No text block in the response.")
    data = json.loads(text)
    validate(data)
    data["date"] = today
    data["generated_at"] = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
    data["model"] = response.model

    NEWS_DIR.mkdir(exist_ok=True)
    (NEWS_DIR / "archive").mkdir(exist_ok=True)
    out = json.dumps(data, ensure_ascii=False, indent=1)
    (NEWS_DIR / "today.json").write_text(out, encoding="utf-8")
    (NEWS_DIR / "archive" / f"{today}.json").write_text(out, encoding="utf-8")
    print(f"Wrote briefing for {today}: {len(data['stories'])} stories, {len(data['quiz'])} quiz questions")


if __name__ == "__main__":
    main()
