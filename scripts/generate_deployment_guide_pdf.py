from __future__ import annotations

from pathlib import Path
import re
import textwrap


ROOT = Path(__file__).resolve().parents[1]
INPUT_FILE = ROOT / "DEPLOYMENT-GUIDE.md"
OUTPUT_FILE = ROOT / "DEPLOYMENT-GUIDE.pdf"

PAGE_WIDTH = 612
PAGE_HEIGHT = 792
LEFT_MARGIN = 54
TOP_MARGIN = 54
BOTTOM_MARGIN = 54
FONT_SIZE = 11
LINE_HEIGHT = 15
MAX_CHARS = 92


def clean_inline_markdown(text: str) -> str:
    text = text.replace("**", "")
    text = text.replace("`", "")
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    return text


def markdown_to_lines(markdown: str) -> list[str]:
    lines: list[str] = []
    in_code_block = False

    for raw_line in markdown.splitlines():
        line = raw_line.rstrip()

        if line.startswith("```"):
            in_code_block = not in_code_block
            if in_code_block:
                lines.append("")
            else:
                lines.append("")
            continue

        if in_code_block:
            wrapped = textwrap.wrap(
                line if line else " ",
                width=MAX_CHARS - 4,
                replace_whitespace=False,
                drop_whitespace=False,
            )
            if wrapped:
                lines.extend([f"    {part}" for part in wrapped])
            else:
                lines.append("")
            continue

        if not line.strip():
            lines.append("")
            continue

        if line.startswith("#"):
            heading = line.lstrip("#").strip().upper()
            lines.append(heading)
            lines.append("")
            continue

        bullet_match = re.match(r"^(\s*)[-*]\s+(.*)$", line)
        number_match = re.match(r"^(\s*)(\d+)\.\s+(.*)$", line)

        if bullet_match:
            content = clean_inline_markdown(bullet_match.group(2))
            wrapped = textwrap.wrap(content, width=MAX_CHARS - 2) or [""]
            for index, part in enumerate(wrapped):
                prefix = "- " if index == 0 else "  "
                lines.append(prefix + part)
            continue

        if number_match:
            number = number_match.group(2)
            content = clean_inline_markdown(number_match.group(3))
            prefix_first = f"{number}. "
            prefix_rest = " " * len(prefix_first)
            wrapped = textwrap.wrap(content, width=MAX_CHARS - len(prefix_first)) or [""]
            for index, part in enumerate(wrapped):
                prefix = prefix_first if index == 0 else prefix_rest
                lines.append(prefix + part)
            continue

        plain = clean_inline_markdown(line)
        wrapped = textwrap.wrap(plain, width=MAX_CHARS) or [""]
        lines.extend(wrapped)

    return lines


def paginate(lines: list[str]) -> list[list[str]]:
    usable_height = PAGE_HEIGHT - TOP_MARGIN - BOTTOM_MARGIN
    lines_per_page = usable_height // LINE_HEIGHT
    pages: list[list[str]] = []

    for index in range(0, len(lines), lines_per_page):
        pages.append(lines[index : index + lines_per_page])

    return pages or [[""]]


def escape_pdf_text(text: str) -> str:
    return text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def build_page_stream(lines: list[str]) -> bytes:
    y = PAGE_HEIGHT - TOP_MARGIN
    commands = ["BT", f"/F1 {FONT_SIZE} Tf", f"{LEFT_MARGIN} {y} Td"]

    first = True
    for line in lines:
        if not first:
            commands.append(f"0 -{LINE_HEIGHT} Td")
        commands.append(f"({escape_pdf_text(line)}) Tj")
        first = False

    commands.append("ET")
    return "\n".join(commands).encode("latin-1", errors="replace")


def write_pdf(pages: list[list[str]], output_path: Path) -> None:
    objects: list[bytes] = []

    def add_object(data: bytes) -> int:
        objects.append(data)
        return len(objects)

    font_id = add_object(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")

    page_object_ids: list[int] = []
    content_object_ids: list[int] = []

    for page_lines in pages:
        stream = build_page_stream(page_lines)
        content_id = add_object(
            b"<< /Length "
            + str(len(stream)).encode("ascii")
            + b" >>\nstream\n"
            + stream
            + b"\nendstream"
        )
        content_object_ids.append(content_id)
        page_object_ids.append(0)

    pages_id_placeholder = add_object(b"")

    for idx, content_id in enumerate(content_object_ids):
        page_data = (
            f"<< /Type /Page /Parent {pages_id_placeholder} 0 R "
            f"/MediaBox [0 0 {PAGE_WIDTH} {PAGE_HEIGHT}] "
            f"/Resources << /Font << /F1 {font_id} 0 R >> >> "
            f"/Contents {content_id} 0 R >>"
        ).encode("ascii")
        page_object_ids[idx] = add_object(page_data)

    kids = " ".join(f"{page_id} 0 R" for page_id in page_object_ids)
    pages_data = f"<< /Type /Pages /Count {len(page_object_ids)} /Kids [{kids}] >>".encode(
        "ascii"
    )
    objects[pages_id_placeholder - 1] = pages_data

    catalog_id = add_object(f"<< /Type /Catalog /Pages {pages_id_placeholder} 0 R >>".encode("ascii"))

    output = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
    offsets = [0]

    for obj_id, obj in enumerate(objects, start=1):
        offsets.append(len(output))
        output.extend(f"{obj_id} 0 obj\n".encode("ascii"))
        output.extend(obj)
        output.extend(b"\nendobj\n")

    xref_start = len(output)
    output.extend(f"xref\n0 {len(objects) + 1}\n".encode("ascii"))
    output.extend(b"0000000000 65535 f \n")

    for offset in offsets[1:]:
        output.extend(f"{offset:010d} 00000 n \n".encode("ascii"))

    output.extend(
        (
            f"trailer\n<< /Size {len(objects) + 1} /Root {catalog_id} 0 R >>\n"
            f"startxref\n{xref_start}\n%%EOF\n"
        ).encode("ascii")
    )

    output_path.write_bytes(output)


def main() -> None:
    markdown = INPUT_FILE.read_text(encoding="utf-8")
    lines = markdown_to_lines(markdown)
    pages = paginate(lines)
    write_pdf(pages, OUTPUT_FILE)
    print(f"Created {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
