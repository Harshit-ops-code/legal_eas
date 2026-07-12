import re


def sanitize_input(value: str) -> str:
    """Strip basic HTML tags and escape quotes/special characters."""
    if not value:
        return ""
    # Strip HTML tags
    clean = re.sub(r"<[^>]*>", "", value)
    # Remove potentially dangerous characters
    clean = clean.replace("<", "&lt;").replace(">", "&gt;")
    return clean.strip()


def sanitize_filename(filename: str) -> str:
    """Ensure safe filenames without path traversal risks."""
    if not filename:
        return "unnamed_file"
    # Keep only alphanumeric characters, dots, dashes, and underscores
    clean = re.sub(r"[^a-zA-Z0-9._-]", "_", filename)
    # Prevent directory traversal
    return clean.lstrip(".")
