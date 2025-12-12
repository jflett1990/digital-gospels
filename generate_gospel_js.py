import re
import json

def parse_gospels(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
    except UnicodeDecodeError:
        with open(file_path, 'r', encoding='latin-1') as f:
            lines = f.readlines()

    gospels = {}
    current_gospel_id = None
    buffer = []
    
    # Pre-process lines to remove page numbers (lines that are just digits)
    clean_lines = []
    for line in lines:
        if re.match(r'^\s*\d+\s*$', line):
            continue
        clean_lines.append(line)

    i = 0
    while i < len(clean_lines):
        line = clean_lines[i]
        stripped = line.strip()
        
        # Check for Gospel headers
        match = re.match(r'^GOSPEL (\d+):', stripped)
        if match:
            new_id = int(match.group(1))
            
            # Save previous buffer
            if current_gospel_id is not None:
                if current_gospel_id not in gospels:
                    gospels[current_gospel_id] = []
                gospels[current_gospel_id].extend(buffer)
                buffer = []
            
            current_gospel_id = new_id
            buffer.append(line)
            i += 1
            continue

        # Check for Gospel 1 Part 2
        if "GOSPEL 1 - PART 2:" in stripped:
            if current_gospel_id is not None:
                if current_gospel_id not in gospels:
                    gospels[current_gospel_id] = []
                gospels[current_gospel_id].extend(buffer)
                buffer = []
            
            current_gospel_id = "1b"
            buffer.append(line)
            i += 1
            continue
            
        if current_gospel_id is not None:
            buffer.append(line)
        
        i += 1

    # Save the last buffer
    if current_gospel_id is not None:
        if current_gospel_id not in gospels:
            gospels[current_gospel_id] = []
        gospels[current_gospel_id].extend(buffer)

    # Now construct the JS object
    js_content = "export const gospelContent = {\n"
    
    def sort_key(k):
        if isinstance(k, int):
            return (k, "")
        if isinstance(k, str) and k.isdigit():
            return (int(k), "")
        match = re.match(r"(\d+)(.*)", str(k))
        if match:
            return (int(match.group(1)), match.group(2))
        return (float('inf'), k)

    for gid in sorted(gospels.keys(), key=sort_key):
        raw_lines = gospels[gid]
        
        # Keep original formatting - just join with preserved line breaks
        full_text = "".join(raw_lines).strip()
        
        # Extract title (simple heuristic)
        title_match = re.search(r'GOSPEL \d+: (.+)', raw_lines[0])
        title = "Unknown"
        if title_match:
            title = title_match.group(1).strip()
            if len(raw_lines) > 1 and not raw_lines[1].strip().startswith('['):
                 title += " " + raw_lines[1].strip()
        
        if gid == 1:
             title = "ERROR 404 - GOD NOT FOUND"
        elif gid == "1b":
             title = "GOSPEL 1 - PART 2: THE CATHEDRAL"
        
        # Escape backticks for JS template literal
        content_escaped = full_text.replace('`', '\\`').replace('${', '\\${')
        
        key_str = f'"{gid}"' if isinstance(gid, str) else gid
        js_content += f"  {key_str}: {{\n"
        js_content += f"    id: \"{gid}\",\n" if isinstance(gid, str) else f"    id: {gid},\n"
        js_content += f"    title: \"{title}\",\n"
        js_content += f"    content: `{content_escaped}`\n"
        js_content += "  },\n"

    js_content += "};\n"
    
    with open(r'c:\Users\kapef\Desktop\New folder\digital-gospels\src\data\gospelContent.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
    print("Successfully generated gospelContent.js")

if __name__ == "__main__":
    parse_gospels(r"c:\Users\kapef\Desktop\New folder\pdf_content.txt")
