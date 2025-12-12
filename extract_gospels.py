import re

def parse_gospels(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    # Remove line numbers
    clean_lines = []
    for line in lines:
        # Match "123: text" or "123" (empty line with number)
        match = re.match(r'^\d+:\s?(.*)$', line)
        if match:
            clean_lines.append(match.group(1).rstrip())
        else:
            # Some lines might not have numbers if they were continuations or something, 
            # but based on the file view, it seems consistent.
            # If no match, keep line as is (or maybe it's a page number line?)
            # Page numbers seem to be just numbers on their own line in the source text sometimes?
            # Actually, looking at the file, every line starts with a number.
            # Except maybe some blank lines?
            # Let's assume if it doesn't match, we skip or keep.
            # But the prompt said "The following code has been modified to include a line number..."
            # So the file on disk might NOT have line numbers if the tool added them?
            # Wait, the tool output said: "The following code has been modified to include a line number...".
            # This implies the FILE itself might NOT have line numbers, but the tool added them for display?
            # Let me check the file content again.
            # The tool output says: "1: THE DIGITAL GOSPELS".
            # If I read the file with python, will it have line numbers?
            # The tool said "The following code has been modified to include a line number...".
            # This usually means the tool added them for the view.
            # BUT, looking at the file content in the view, it has "14: 1. GOSPEL 1: ERROR 404...".
            # And "38: 1". "39: 2". These look like page numbers from the PDF extraction.
            # AND the tool added its OWN line numbers?
            # No, the tool output format is `LineNumber: Content`.
            # Example: `1: THE DIGITAL GOSPELS`
            # If the file has line numbers in it, it would look like `1: 1: THE DIGITAL GOSPELS`?
            # No, the tool output just shows `1: THE DIGITAL GOSPELS`.
            # This suggests the file content is just "THE DIGITAL GOSPELS" on line 1.
            # BUT, I see lines like "38: 1" and "39: 2" in the content.
            # These are likely page numbers from the PDF.
            # So I need to handle page numbers.
            
            # Let's assume the file on disk does NOT have the "1: " prefix added by the tool.
            clean_lines.append(line.rstrip())

    full_text = '\n'.join(clean_lines)
    
    # Split into sections based on "GOSPEL X:" or "Interlude:"
    # But wait, the table of contents lists them.
    # The actual content starts later.
    # Gospel 1 starts at "GOSPEL 1: ERROR 404"
    
    # We need to identify the start of each gospel.
    # Pattern: ^GOSPEL \d+:
    
    sections = []
    current_section = None
    
    # Regex for section headers
    header_pattern = re.compile(r'^(GOSPEL \d+|Interlude):', re.MULTILINE | re.IGNORECASE)
    
    # We can iterate through lines and look for headers.
    # But titles are split across lines sometimes.
    # Example:
    # GOSPEL 2: THE
    # CRUCIFIXION OF THE
    # LAST TELEVISION
    
    # Strategy:
    # 1. Find all start indices of "GOSPEL X" or "Interlude".
    # 2. Extract text between them.
    # 3. Parse title and content.
    
    # Let's try a state machine approach.
    
    lines = clean_lines
    gospels = {}
    current_id = 0
    buffer = []
    capture = False
    
    # Skip TOC and preamble
    start_index = 0
    for i, line in enumerate(lines):
        if "GOSPEL 1: ERROR 404" in line:
            start_index = i
            break
            
    for i in range(start_index, len(lines)):
        line = lines[i]
        
        # Check for new Gospel start
        if re.match(r'^GOSPEL \d+:', line):
            # Save previous if exists
            if current_id > 0:
                gospels[current_id]['content'] = '\n'.join(buffer).strip()
                buffer = []
            
            # Start new
            # Extract ID
            m = re.search(r'GOSPEL (\d+):', line)
            if m:
                current_id = int(m.group(1))
                gospels[current_id] = {'id': current_id, 'title': '', 'hash': '', 'content': ''}
                
                # Title might be on this line and next lines
                # We'll extract title from the text until we hit [GLITCH SERMON] or [HASH] or text body
                # Actually, let's just capture everything into content first, then clean up title/hash?
                # No, we need separate fields.
                
                # Let's capture the title lines.
                # The title ends when we see a bracketed tag like [GLITCH SERMON] or [HASH] or just empty lines?
                # Or maybe we can just hardcode the titles based on the TOC?
                # No, better to extract.
                
                # Let's just dump everything into 'content' for now, including the title line?
                # The user wants "exactly whats in the PDF".
                # In the current gospelContent.js, the content includes the [GLITCH SERMON] tags etc.
                # But NOT the "GOSPEL X: TITLE" line usually.
                # Let's check Gospel 1 in current JS.
                # Title: "ERROR 404 - GOD NOT FOUND"
                # Content starts with: "[GLITCH SERMON: ..."
                
                # So we need to parse the title.
                # Line: "GOSPEL 1: ERROR 404"
                # Next line: "— GOD NOT FOUND"
                
                # Let's accumulate lines into buffer.
                # But we need to separate title from content.
                
                # Let's use a simpler approach:
                # Store the full raw text of the section.
                # Then post-process to extract title and hash.
                
                buffer.append(line)
                continue

        # Check for Interlude?
        # The current gospelContent.js only has Gospels 1, 2, 3...
        # Does it have Interludes?
        # Let's check the keys in gospelContent.js.
        # It has 1, 2, 3...
        # Are interludes separate IDs?
        # The TOC says:
        # 1. GOSPEL 1
        # 2. Interlude
        # 3. GOSPEL 2
        # So Interludes might be skipped or treated as separate entries?
        # The user request is "gospels are still incorecct".
        # Maybe I should only focus on GOSPELS?
        # Let's check if Interludes are in the current JS.
        # I didn't see any Interludes in the first 800 lines of JS.
        # Gospel 1 is ID 1. Gospel 2 is ID 2.
        # In TOC: Gospel 1 is item 1. Interlude is item 2. Gospel 2 is item 3.
        # So maybe Interludes are ignored? Or maybe they are part of the previous gospel?
        # Or maybe they are missing?
        # "they should be exactly whats in the PDF i provided"
        # If the PDF has interludes, maybe they should be included?
        # But the structure is `gospelContent = { 1: { ... }, 2: { ... } }`.
        # This implies keys are Gospel numbers.
        # So I will stick to extracting GOSPEL 1, GOSPEL 2, etc.
        # And maybe ignore interludes for now unless I see a place for them.
        
        if current_id > 0:
            buffer.append(line)

    # Save last one
    if current_id > 0:
        gospels[current_id]['content'] = '\n'.join(buffer).strip()

    # Post-process to clean up content and extract metadata
    for gid, data in gospels.items():
        raw = data['content']
        lines = raw.split('\n')
        
        # Extract Title
        # Usually starts with GOSPEL X: ...
        # We need to join lines until we hit a [TAG] or empty line?
        # Or just take the first few lines?
        
        title_lines = []
        content_start_idx = 0
        
        for i, line in enumerate(lines):
            if line.strip().startswith('['):
                content_start_idx = i
                break
            # Also stop if we hit a line that looks like body text?
            # But the PDF usually has tags at the start.
            # Except Gospel 1:
            # GOSPEL 1: ERROR 404
            # — GOD NOT FOUND
            # [GLITCH SERMON...]
            
            # Gospel 2:
            # GOSPEL 2: THE
            # CRUCIFIXION OF THE
            # LAST TELEVISION
            # [Broadcasting live...]
            
            title_lines.append(line)
        
        # Clean title
        full_title_raw = ' '.join(title_lines)
        # Remove "GOSPEL X:"
        title_clean = re.sub(r'GOSPEL \d+:', '', full_title_raw).strip()
        # Remove extra whitespace
        title_clean = re.sub(r'\s+', ' ', title_clean)
        data['title'] = title_clean
        
        # Extract Hash
        # Look for [HASH: ...] in the first few lines of content
        content_lines = lines[content_start_idx:]
        hash_val = ""
        for line in content_lines[:20]: # Check first 20 lines
            m = re.search(r'\[HASH: (0x[A-Za-z0-9]+)\]', line)
            if m:
                hash_val = m.group(1)
                break
        data['hash'] = hash_val
        
        # Content is the rest
        # But we should probably include the tags in the content as they are part of the "text".
        # The user said "exactly whats in the PDF".
        # So I will keep the content lines as is, but maybe trim the title lines from the top?
        # Yes, remove the title lines we extracted.
        
        # Also, we need to remove page numbers.
        # Page numbers are single numbers on a line.
        # Regex: ^\d+$
        
        final_content_lines = []
        for line in content_lines:
            if re.match(r'^\d+$', line.strip()):
                continue
            final_content_lines.append(line)
            
        data['content'] = '\n'.join(final_content_lines).strip()

    # Generate JS
    print("export const gospelContent = {")
    for gid in sorted(gospels.keys()):
        g = gospels[gid]
        print(f"  {gid}: {{")
        print(f"    id: {gid},")
        print(f"    title: {repr(g['title'])},")
        print(f"    hash: {repr(g['hash'])},")
        print(f"    content: `{g['content']}`")
        print("  },")
    print("};")

if __name__ == "__main__":
    parse_gospels(r"c:\Users\kapef\Desktop\New folder\pdf_content.txt")
