import os
import hashlib

files = sorted(
    f for f in os.listdir('.')
    if os.path.isfile(f) and f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'))
)
seen = {}
for f in files:
    h = hashlib.sha256(open(f, 'rb').read()).hexdigest()
    seen.setdefault(h, []).append(f)

print('total image files:', len(files))
print('unique content hashes:', len(seen))
for matches in seen.values():
    if len(matches) > 1:
        print('DUPLICATE', len(matches), matches)
print('files:')
for f in files:
    print(f)
