import serial
import time
import re

bt = serial.Serial("COM13", 9600,timeout=1)

time.sleep(2)

print("Bluetooth Connected")

WAKE_WORD = "ashu"

DEFAULT_TURN_DEGREES = 90

SPLITTERS = [
    r"\bafter\s+that\b",
    r"\bthen\b",
    r"\band\b",
]

ACTION_MAP = [

    (r"\bgo\s+ahead\b",             "forward"),
    (r"\bmove\s+forward\b",         "forward"),
    (r"\bgo\s+forward\b",           "forward"),
    (r"\bforward\b",                "forward"),
    (r"\bmove\b",                   "forward"),

    (r"\bmove\s+backward\b",        "backward"),
    (r"\bgo\s+backward\b",          "backward"),
    (r"\bbackward\b",               "backward"),
    (r"\breverse\b",                "backward"),
    (r"\bback\s+up\b",              "backward"),
    (r"\bback\b",                   "backward"),

    (r"\btake\s+a\s+left\s+turn\b", "left"),
    (r"\btake\s+a\s+left\b",        "left"),
    (r"\bturn\s+left\b",            "left"),
    (r"\bgo\s+left\b",              "left"),
    (r"\bleft\b",                   "left"),

    (r"\btake\s+a\s+right\s+turn\b","right"),
    (r"\btake\s+a\s+right\b",       "right"),
    (r"\bturn\s+right\b",           "right"),
    (r"\bgo\s+right\b",             "right"),
    (r"\bright\b",                  "right"),

    (r"\bstop\b",                   "stop"),
    (r"\bhalt\b",                   "stop"),
    (r"\bfreeze\b",                 "stop"),
    (r"\bstand\s+still\b",          "stop"),
]

ACTION_CODE = {
    "forward" : "F",
    "backward": "B",
    "left"    : "L",
    "right"   : "R",
    "stop"    : "S",
}

TIME_PATTERN = re.compile(
    r"for\s+(\d+(?:\.\d+)?)\s*(?:seconds?|secs?|s)\b",
    re.IGNORECASE,
)

DIST_PATTERN = re.compile(
    r"(\d+(?:\.\d+)?)\s*(?:centimeters?|cm)\b",
    re.IGNORECASE,
)

DEGREE_PATTERN = re.compile(
    r"(\d+(?:\.\d+)?)\s*(?:degrees?|deg|°)",
    re.IGNORECASE,
)

def clean_number(num_str: str) -> str:

    value = float(num_str)

    return str(int(value)) if value == int(value) else str(value)

def remove_wake_word(text: str) -> str:

    text = text.lower().strip()

    wake_pattern = r"\b" + re.escape(WAKE_WORD) + r"\b"

    text = re.sub(wake_pattern, "", text)

    text = re.sub(r"\s+", " ", text).strip()

    return text

def split_commands(text: str) -> list:

    combined = "|".join(SPLITTERS)

    parts = re.split(combined, text, flags=re.IGNORECASE)

    return [p.strip() for p in parts if p.strip()]

def detect_action(fragment: str):

    for pattern, action in ACTION_MAP:

        if re.search(pattern, fragment, re.IGNORECASE):

            return action

    return None

def encode_command(fragment: str):

    action = detect_action(fragment)

    if action is None:

        return None

    code = ACTION_CODE[action]

    if action == "stop":

        return "S"

    if action in ("left", "right"):

        deg_match = DEGREE_PATTERN.search(fragment)

        if deg_match:

            return f"{code}{clean_number(deg_match.group(1))}"

        return f"{code}{DEFAULT_TURN_DEGREES}"

    time_match = TIME_PATTERN.search(fragment)

    if time_match:

        return f"{code}T{clean_number(time_match.group(1))}"

    dist_match = DIST_PATTERN.search(fragment)

    if dist_match:

        return f"{code}{clean_number(dist_match.group(1))}"

    return code

def parse(user_input: str) -> str:

    cleaned = remove_wake_word(user_input)

    fragments = split_commands(cleaned)

    codes = []

    for fragment in fragments:

        code = encode_command(fragment)

        if code:

            codes.append(code)

    return ",".join(codes) if codes else "UNKNOWN"

def interactive_mode() -> None:

    print("\nRC Crawler Interactive Mode")
    print("Type command or 'quit'\n")

    while True:

        try:

            raw = input("> ").strip()

        except (EOFError, KeyboardInterrupt):

            print("\nGoodbye!")

            break

        if not raw:

            continue

        if raw.lower() in ("quit", "exit", "q"):

            print("Goodbye!")

            break

        result = parse(raw)

        print(f"Parsed: {result}")

        bt.write((result + "\n").encode())

        print("Sent to crawler\n")

if __name__ == "__main__":

    interactive_mode()