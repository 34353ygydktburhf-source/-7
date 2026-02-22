import os
import re

def fix_paths(directory):
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith(('.html', '.js', '.css')):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
                
                # Fix assets/assets/img -> assets/img
                new_content = content.replace('assets/assets/img/', 'assets/img/')
                # Fix pure img/ -> assets/img/
                new_content = re.sub(r'(?<!assets/)\bimg/', 'assets/img/', new_content)
                
                if new_content != content:
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"Fixed paths in {filepath}")

fix_paths('d:/New folder/project')
