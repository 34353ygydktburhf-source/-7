import os

def replace_in_files(directory, search_map):
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith(('.html', '.js', '.css', '.json')):
                path = os.path.join(root, file)
                try:
                    with open(path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    new_content = content
                    for search, replace in search_map.items():
                        new_content = new_content.replace(search, replace)
                    
                    if new_content != content:
                        with open(path, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        print(f"Updated {path}")
                except Exception as e:
                    print(f"Error processing {path}: {e}")

search_map = {
    'src="img/': 'src="assets/img/',
    "url('img/": "url('assets/img/",
    'img/money-bag.png': 'assets/img/money-bag.png',
    'img/gold-coin.png': 'assets/img/gold-coin.png',
    'img/shop-bg.png': 'assets/img/shop-bg.png'
}

replace_in_files('d:/New folder/project', search_map)
print("Replacement complete.")
