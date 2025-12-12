
def find_gospels(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
    except UnicodeDecodeError:
        with open(file_path, 'r', encoding='latin-1') as f:
            lines = f.readlines()

    for i, line in enumerate(lines):
        if "GOSPEL" in line:
            print(f"{i+1}: {line.strip()}")

if __name__ == "__main__":
    find_gospels(r"c:\Users\kapef\Desktop\New folder\pdf_content.txt")
